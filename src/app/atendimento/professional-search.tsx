"use client";
import { useState, useEffect, useRef } from "react";
import type { Professional } from "../../services/professionals";

import { SearchPage, Filters, ProfileList, Card } from "./search-styles";
import { SearchIcon } from "./search-icon";
import { Button } from "../../components/button";

function normalize(value: string) {
  return value.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

function resultCount(total: number) {
  if (!total) return "Nenhum profissional encontrado";
  return total === 1
    ? "1 profissional encontrado"
    : total + " profissionais encontrados";
}

async function loadProfiles(): Promise<Professional[]> {
  const response = await fetch("/api/profissionais");
  if (!response.ok) throw new Error("Falha ao carregar profissionais");
  return response.json();
}

export function ProfessionalSearch() {
  const [data, setData] = useState<Professional[] | "loading" | "error">(
    "loading",
  );
  const profiles = Array.isArray(data) ? data : null;
  const started = useRef(false);
  function load() {
    loadProfiles().then(setData, () => setData("error"));
  }
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    load();
  }, []);
  function retry() {
    field.current?.focus();
    setData("loading");
    load();
  }
  const [term, setTerm] = useState("");
  const [mode, setMode] = useState("");
  const [specialty, setSpecialty] = useState("");
  const field = useRef<HTMLInputElement>(null);
  function clearFilters() {
    setTerm("");
    setMode("");
    setSpecialty("");
    field.current?.focus();
  }
  const query = normalize(term);
  const results =
    profiles?.filter(
      (p) =>
        (!mode || mode === p.mode) &&
        (!specialty || specialty === p.specialty) &&
        (normalize(p.name).includes(query) ||
          normalize(p.specialty).includes(query)),
    ) ?? [];
  const specialties = Array.from(
    new Set(profiles?.map((p) => p.specialty)),
  ).sort((a, b) => a.localeCompare(b, "pt-BR"));
  return (
    <SearchPage>
      <h1>Buscar atendimento</h1>
      <p>
        Busque por nome ou especialidade e escolha como prefere receber
        atendimento.
      </p>
      <p className="notice">
        <SearchIcon name="info" />
        Profissionais fictícios, dados de demonstração.
      </p>
      <Filters
        role="search"
        aria-label="Profissionais"
        autoComplete="off"
        onSubmit={(e) => e.preventDefault()}
      >
        <label>
          Nome ou especialidade
          <SearchIcon name="search" />
          <input
            ref={field}
            type="search"
            placeholder="Ex. Psicologia"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
        </label>
        <label>
          Especialidade
          <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
          >
            <option value="">Todas</option>
            {specialties.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Modalidade
          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="">Todas</option>
            <option>Online</option>
            <option>Presencial</option>
          </select>
        </label>
        <Button variant="outline" onClick={clearFilters}>
          Limpar filtros
        </Button>
      </Filters>
      <p role="status">
        {data === "error"
          ? "Não foi possível carregar os perfis. Verifique sua conexão."
          : profiles
            ? resultCount(results.length)
            : "Carregando profissionais…"}
      </p>
      <section aria-label="Resultados" aria-busy={data === "loading"}>
        {data === "error" ? (
          <Button onClick={retry}>Tentar novamente</Button>
        ) : profiles && !results.length ? (
          <p>
            Experimente outro nome ou limpe os filtros para ver todos os perfis.
          </p>
        ) : profiles ? (
          <ProfileList role="list" aria-label="Profissionais">
            {results.map((p) => (
              <ProfessionalCard key={p.id} profile={p} />
            ))}
          </ProfileList>
        ) : (
          <ProfileList as="div" aria-hidden="true">
            <div />
            <div />
            <div />
          </ProfileList>
        )}
      </section>
    </SearchPage>
  );
}
function ProfessionalCard({ profile }: { profile: Professional }) {
  const [open, setOpen] = useState(false);
  const id = "details-" + profile.id;
  const action = open ? "Fechar detalhes" : "Ver detalhes";
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("");
  return (
    <Card>
      <div className="identity">
        <span aria-hidden="true">{initials}</span>
        <div>
          <h2>{profile.name}</h2>
          <p>{profile.specialty}</p>
          <p>{profile.pronouns}</p>
        </div>
      </div>
      <div className="facts">
        <span>
          <SearchIcon name={profile.mode === "Online" ? "video" : "clinic"} />
          {profile.mode}
        </span>
        <span>
          <SearchIcon name="pin" />
          {profile.city}, {profile.state}
        </span>
      </div>
      <div className="badges">
        {profile.badges.map((label) => (
          <span key={label}>
            <SearchIcon name="check" />
            {label}
          </span>
        ))}
      </div>
      <Button
        variant="outline"
        aria-label={action + " de " + profile.name}
        aria-controls={id}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {action}
        <SearchIcon name="expand" />
      </Button>
      <div id={id} hidden={!open}>
        <h3>Horários ilustrativos</h3>
        <p>{profile.hours}</p>
        <h3>Forma de atendimento</h3>
        <p>{profile.care}</p>
      </div>
    </Card>
  );
}
