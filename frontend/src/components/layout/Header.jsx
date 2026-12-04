import { useEffect, useRef, useState } from "react";
import {
  Menu,
  Search,
  ChevronDown,
  UserRound,
  LoaderCircle,
  ArrowUpRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

const getClientName = (client) =>
  [client.firstName, client.middleName, client.lastName, client.suffix]
    .filter(Boolean)
    .join(" ");

const getClientAddress = (client) => {
  const address = client.presentAddress || {};

  return [address.barangay, address.municipality].filter(Boolean).join(", ");
};

export default function Header({ onMenuClick }) {
  const navigate = useNavigate();

  const searchRef = useRef(null);
  const containerRef = useRef(null);

  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [searching, setSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchError, setSearchError] = useState("");

  // Search clients as the user types.
  useEffect(() => {
    const keyword = search.trim();

    if (keyword.length < 2) {
      setSuggestions([]);
      setSearching(false);
      setSearchError("");
      return;
    }

    const controller = new AbortController();

    const timeout = setTimeout(async () => {
      try {
        setSearching(true);
        setSearchError("");

        const response = await fetch(
          `${API_URL}/clients?search=${encodeURIComponent(keyword)}`,
          {
            method: "GET",
            credentials: "include",
            signal: controller.signal,
          },
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to search clients.");
        }

        const clients = Array.isArray(result)
          ? result
          : result.clients || result.data || [];

        setSuggestions(clients);
        setShowSuggestions(true);
      } catch (error) {
        if (error.name !== "AbortError") {
          setSuggestions([]);
          setSearchError(error.message || "Search failed.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setSearching(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [search]);

  // Close suggestions when clicking outside.
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard shortcut: /
  useEffect(() => {
    const handleShortcut = (event) => {
      if (
        event.key === "/" &&
        !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)
      ) {
        event.preventDefault();
        searchRef.current?.focus();
      }

      if (event.key === "Escape") {
        setShowSuggestions(false);
        searchRef.current?.blur();
      }
    };

    document.addEventListener("keydown", handleShortcut);

    return () => document.removeEventListener("keydown", handleShortcut);
  }, []);

  const handleSelectClient = (client) => {
    setSearch("");
    setSuggestions([]);
    setShowSuggestions(false);

    navigate(`/clients/${client._id}`);
  };

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
      {/* Left */}
      <div className="flex shrink-0 items-center gap-4">
        <button
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div className="hidden items-center gap-2 text-sm text-slate-400 sm:flex">
          <span>PEISER</span>
          <span className="text-slate-300">/</span>
          <span>Management Information System</span>
        </div>
      </div>

      {/* Right */}
      <div className="flex min-w-0 flex-1 items-center justify-end gap-3 sm:gap-5">
        {/* Client Search */}
        <div ref={containerRef} className="relative w-full max-w-[340px]">
          <div
            className={`flex items-center gap-2 rounded-lg border bg-slate-50 px-3 py-2.5 transition ${
              showSuggestions && search.trim().length >= 2
                ? "border-[#3B65A0] bg-white ring-2 ring-[#3B65A0]/10"
                : "border-slate-200"
            }`}
          >
            {searching ? (
              <LoaderCircle
                size={16}
                className="shrink-0 animate-spin text-[#3B65A0]"
              />
            ) : (
              <Search size={16} className="shrink-0 text-slate-400" />
            )}

            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search clients..."
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
            />

            <span className="hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-400 sm:block">
              /
            </span>
          </div>

          {/* Suggestions Dropdown */}
          {showSuggestions && search.trim().length >= 2 && (
            <div className="absolute right-0 top-full z-50 mt-2 max-h-[420px] w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Client Results
                </p>

                {!searching && (
                  <span className="text-[10px] text-slate-400">
                    {suggestions.length} found
                  </span>
                )}
              </div>

              <div className="max-h-[350px] overflow-y-auto">
                {searching && suggestions.length === 0 && (
                  <div className="flex items-center justify-center gap-2 px-4 py-8 text-xs text-slate-400">
                    <LoaderCircle size={15} className="animate-spin" />
                    Searching clients...
                  </div>
                )}

                {!searching && searchError && (
                  <div className="px-4 py-7 text-center">
                    <p className="text-xs font-medium text-red-600">
                      {searchError}
                    </p>
                  </div>
                )}

                {!searching && !searchError && suggestions.length === 0 && (
                  <div className="px-4 py-8 text-center">
                    <UserRound
                      size={22}
                      className="mx-auto mb-2 text-slate-300"
                    />
                    <p className="text-sm font-semibold text-slate-600">
                      No clients found
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Try another name or client code.
                    </p>
                  </div>
                )}

                {suggestions.map((client) => {
                  const name = getClientName(client);

                  return (
                    <button
                      key={client._id}
                      type="button"
                      onClick={() => handleSelectClient(client)}
                      className="group flex w-full items-center gap-3 border-b border-slate-100 px-4 py-3 text-left transition last:border-0 hover:bg-[#eff6ff]"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#dbeafe] text-xs font-bold text-[#294f85]">
                        {name
                          ? name
                              .split(" ")
                              .slice(0, 2)
                              .map((part) => part[0])
                              .join("")
                              .toUpperCase()
                          : "CL"}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-slate-800 group-hover:text-[#294F85]">
                          {name || "Unnamed Client"}
                        </p>

                        <p className="mt-1 truncate text-[10px] text-slate-400">
                          {client.clientCode || "No client code"}
                          {getClientAddress(client) &&
                            ` · ${getClientAddress(client)}`}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={15}
                        className="shrink-0 text-slate-300 transition group-hover:text-[#294F85]"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="hidden h-8 w-px bg-slate-200 sm:block" />

        <button className="flex shrink-0 items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-peso-100 text-xs font-bold text-peso-700">
            PA
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-xs font-semibold text-slate-700">
              PESO Administrator
            </p>
            <p className="text-[10px] text-slate-400">Super Admin</p>
          </div>

          <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
        </button>
      </div>
    </header>
  );
}
