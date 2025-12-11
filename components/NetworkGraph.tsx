import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { ACTORS } from '../constants';
import { AxisType, Actor, NetworkNode, NetworkLink, Region, Commune } from '../types';
import { Filter, Printer, MapPin } from 'lucide-react';

const NetworkGraph: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);
  const [filterRegion, setFilterRegion] = useState<Region | 'ALL'>('ALL');
  const [filterCommune, setFilterCommune] = useState<Commune | 'ALL'>('ALL');

  // Compute available communes based on Region
  const availableCommunes = React.useMemo(() => {
    if (filterRegion === 'ALL') {
      // Return all unique communes
      const all = new Set<Commune>();
      ACTORS.forEach(a => a.communes.forEach(c => all.add(c)));
      return Array.from(all);
    } else {
      // Return communes for actors in this region
      const relevant = new Set<Commune>();
      ACTORS.filter(a => a.regions.includes(filterRegion))
            .forEach(a => a.communes.forEach(c => relevant.add(c)));
      return Array.from(relevant);
    }
  }, [filterRegion]);

  // Reset commune filter when region changes if it's no longer valid
  useEffect(() => {
    if (filterCommune !== 'ALL' && !availableCommunes.includes(filterCommune)) {
      setFilterCommune('ALL');
    }
  }, [filterRegion, availableCommunes]);


  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = 600;

    // 1. Prepare Data based on Filters
    const filteredActors = ACTORS.filter(actor => {
      const matchRegion = filterRegion === 'ALL' || actor.regions.includes(filterRegion);
      const matchCommune = filterCommune === 'ALL' || actor.communes.includes(filterCommune) || actor.communes.includes(Commune.TOUTES);
      return matchRegion && matchCommune;
    });

    const axesNodes: NetworkNode[] = Object.values(AxisType).map((axis) => ({
      id: axis,
      name: axis,
      type: 'axis',
      group: axis,
      radius: 40,
      x: width / 2, // Initial positions to help convergence
      y: height / 2
    }));

    const actorNodes: NetworkNode[] = filteredActors.map((actor) => ({
      id: actor.id,
      name: actor.name,
      type: 'actor',
      group: 'center', // Will act as a fallback
      radius: 8 + (actor.axes.length * 2), // Size based on connectivity
      data: actor
    }));

    const nodes: NetworkNode[] = [...axesNodes, ...actorNodes];

    const links: NetworkLink[] = [];
    filteredActors.forEach((actor) => {
      actor.axes.forEach((axis) => {
        links.push({
          source: actor.id,
          target: axis,
          value: 1
        });
      });
    });

    // 2. Setup Simulation
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous render

    // Color scale
    const colorScale = d3.scaleOrdinal<string>()
      .domain(Object.values(AxisType))
      .range(['#3b82f6', '#10b981', '#f59e0b']); // Blue, Green, Amber

    const simulation = d3.forceSimulation(nodes)
      .force("link", d3.forceLink(links).id((d: any) => d.id).distance(100))
      .force("charge", d3.forceManyBody().strength(-200))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collide", d3.forceCollide().radius((d: any) => d.radius + 5));

    // 3. Draw Elements
    
    // Links
    const link = svg.append("g")
      .attr("stroke", "#94a3b8")
      .attr("stroke-opacity", 0.4)
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke-width", 1);

    // Nodes
    const node = svg.append("g")
      .attr("stroke", "#fff")
      .attr("stroke-width", 1.5)
      .selectAll("g")
      .data(nodes)
      .join("g")
      .call(drag(simulation) as any);

    // Node Circles
    node.append("circle")
      .attr("r", (d) => d.radius)
      .attr("fill", (d) => {
        if (d.type === 'axis') return colorScale(d.id);
        // For actors, color by their primary axis interaction or gray
        if (d.data && d.data.axes.length > 0) return colorScale(d.data.axes[0]);
        return "#64748b";
      })
      .attr("class", "cursor-pointer transition-all duration-200 hover:opacity-80")
      .on("click", (event, d) => {
        setSelectedNode(d);
        event.stopPropagation();
      });

    // Labels for Axes
    node.filter(d => d.type === 'axis')
      .append("text")
      .text(d => d.name)
      .attr("x", 0)
      .attr("y", -50)
      .attr("text-anchor", "middle")
      .attr("class", "text-sm font-extrabold fill-black pointer-events-none bg-white")
      .style("font-size", "14px")
      .style("font-weight", "800")
      .style("fill", "#000000") 
      .clone(true).lower()
      .attr("stroke", "white")
      .attr("stroke-width", 4);
      
    // Labels for Actors
    // Store selection to apply clone effect
    const actorLabels = node.filter(d => d.type === 'actor' && d.radius > 12)
      .append("text")
      .text(d => d.name.split(' ')[0]) // Short name
      .attr("x", 0)
      .attr("y", (d) => d.radius + 14)
      .attr("text-anchor", "middle")
      .attr("class", "text-[11px] font-bold fill-black pointer-events-none")
      .style("fill", "#000000")
      .style("font-weight", "700");

    // Add semi-transparent background halo for readability
    actorLabels.clone(true).lower()
      .attr("stroke", "rgba(255, 255, 255, 0.85)") // White with slight transparency
      .attr("stroke-width", 3) // Thickness of the background
      .style("stroke-linecap", "round")
      .style("stroke-linejoin", "round");

    // 4. Update Function
    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      node
        .attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    // Drag behavior
    function drag(sim: d3.Simulation<NetworkNode, undefined>) {
      function dragstarted(event: any, d: any) {
        if (!event.active) sim.alphaTarget(0.3).restart();
        d.fx = d.x;
        d.fy = d.y;
      }

      function dragged(event: any, d: any) {
        d.fx = event.x;
        d.fy = event.y;
      }

      function dragended(event: any, d: any) {
        if (!event.active) sim.alphaTarget(0);
        d.fx = null;
        d.fy = null;
      }

      return d3.drag()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended);
    }

    // Cleanup
    return () => {
      simulation.stop();
    };
  }, [filterRegion, filterCommune]); 

  return (
    <div className="flex flex-col gap-4">
      
      {/* HEADER FOR PRINT ONLY */}
      <div className="hidden print:block mb-8 font-serif">
        <h1 className="text-2xl font-bold text-black mb-4">Cartographie RSE : Interactions et Opportunités Territoriales</h1>
        <div className="bg-slate-50 border-l-4 border-black p-4 text-black text-sm text-justify leading-relaxed">
          <h2 className="font-bold text-base mb-2">Contexte et Justification du Recours à la RSE</h2>
          <p className="mb-2">
            Dans un contexte de décentralisation et de ressources budgétaires limitées, le recours au mécanisme de la <strong>Responsabilité Sociétale des Entreprises (RSE)</strong> n'est plus une option philanthropique, mais un levier stratégique de Marketing Territorial et de développement local.
          </p>
          <p>
            Les entreprises cartographiées ci-dessous cherchent à passer d'une RSE de "gestion des risques" à une RSE de "valeur partagée". L'opportunité réside dans l'alignement des intérêts : pour la Commune (accès aux fonds et compétences technologiques) et pour l'Entreprise (Renforcement du Permis social d'opérer et stabilisation du bassin d'emploi).
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 print:hidden">
        <div className="text-slate-500 text-sm">
           <p>Filtrer par Zone ou Commune pour cibler les interactions.</p>
        </div>
        <button 
          onClick={() => window.print()}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors text-sm font-medium whitespace-nowrap"
        >
          <Printer className="w-4 h-4" />
          Imprimer le Graphique
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 h-[700px] print:h-auto print:block">
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden relative print:border-none print:shadow-none print:w-full print:h-[800px] print:overflow-visible" ref={containerRef}>
          
          {/* Info Overlay - Hidden in Print */}
          <div className="absolute top-4 left-4 z-10 bg-white/95 p-3 rounded-lg shadow-sm border border-slate-100 max-w-xs print:hidden">
            <p className="font-semibold text-slate-700 text-sm">Schéma Conceptuel</p>
            <p className="text-xs text-slate-500 mt-1">
              Les 3 axes structurants sont fixes. Les entreprises gravitent selon leurs contributions.
            </p>
          </div>

          {/* Filter Controls - Hidden in Print */}
          <div className="absolute top-4 right-4 z-10 print:hidden flex flex-col gap-2 items-end">
            {/* Region Filter */}
            <div className="flex items-center gap-2 bg-white p-1.5 rounded-lg shadow-sm border border-slate-200">
              <Filter className="w-4 h-4 text-slate-400 ml-1" />
              <select 
                value={filterRegion} 
                onChange={(e) => {
                  setFilterRegion(e.target.value as Region | 'ALL');
                  setSelectedNode(null);
                }}
                className="text-xs font-medium text-slate-700 bg-transparent outline-none border-none pr-2 cursor-pointer focus:ring-0 max-w-[150px]"
              >
                <option value="ALL">Toutes les zones</option>
                {Object.values(Region).map(r => (
                  <option key={r} value={r}>{r.split('(')[0].trim()}</option>
                ))}
              </select>
            </div>

            {/* Commune Filter */}
            <div className="flex items-center gap-2 bg-white p-1.5 rounded-lg shadow-sm border border-slate-200">
              <MapPin className="w-4 h-4 text-slate-400 ml-1" />
              <select 
                value={filterCommune} 
                onChange={(e) => {
                  setFilterCommune(e.target.value as Commune | 'ALL');
                  setSelectedNode(null);
                }}
                className="text-xs font-medium text-slate-700 bg-transparent outline-none border-none pr-2 cursor-pointer focus:ring-0 max-w-[150px]"
              >
                <option value="ALL">Toutes communes</option>
                {availableCommunes.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <svg ref={svgRef} className="w-full h-full bg-slate-50 print:bg-white print:w-full print:h-full" />
        </div>

        {/* Detail Card Sidebar - Hidden in Print */}
        <div className="w-full md:w-80 bg-white rounded-xl shadow-sm border border-slate-200 p-6 overflow-y-auto custom-scrollbar print:hidden">
          {selectedNode && selectedNode.type === 'actor' && selectedNode.data ? (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-800 border-b pb-2">{selectedNode.data.name}</h3>
              <div>
                <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Secteur</span>
                <p className="text-slate-700">{selectedNode.data.sector}</p>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Zone & Commune</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedNode.data.regions.map(r => (
                    <span key={r} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full">{r.split(' ')[0]}</span>
                  ))}
                  {selectedNode.data.communes.map(c => (
                    <span key={c} className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full">{c}</span>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Contribution RSE</span>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">{selectedNode.data.contribution}</p>
              </div>
               {selectedNode.data.projectExample && (
                <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                  <span className="text-xs font-bold text-blue-600 uppercase">Projet Pilote</span>
                  <p className="text-xs text-blue-800 mt-1">{selectedNode.data.projectExample}</p>
                </div>
              )}
               {selectedNode.data.contact && (
                <div className="text-xs text-slate-500 break-words mt-4">
                  <span className="font-semibold">Contact: </span> {selectedNode.data.contact}
                </div>
              )}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
              </svg>
              <p>
                {filterRegion === 'ALL' && filterCommune === 'ALL'
                  ? "Cliquez sur une bulle pour voir les détails stratégiques." 
                  : "Seuls les acteurs correspondants aux filtres sont affichés."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NetworkGraph;