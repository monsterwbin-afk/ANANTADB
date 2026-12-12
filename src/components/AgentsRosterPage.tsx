import React, { useState, useMemo } from 'react';
import { SectionLabel, SectionTitle } from './DeepDive';
import { BASE_ROSTER } from './Characters';
import { useLanguage } from '../context/LanguageContext';
import { ArrowLeft, ArrowRight, Search, Users, X } from 'lucide-react';

const ROSTER_UI: Record<string, {
  backHome: string;
  subtitle: string;
  allFilter: string;
  searchPlaceholder: string;
  totalLabel: string;
  emptyText: string;
  resetText: string;
}> = {
  EN: {
    backHome: 'BACK TO HOME',
    subtitle: 'Confirmed A.C.D. field operatives, combat specialists, and tactical leads stationed across Nova City.',
    allFilter: 'ALL AGENTS',
    searchPlaceholder: 'Search agent name, role, or tag...',
    totalLabel: 'CONFIRMED OPERATIVES',
    emptyText: 'No matching A.C.D. operatives found.',
    resetText: 'RESET FILTERS',
  },
  CN: {
    backHome: '返回主页',
    subtitle: '驻扎在新星市的全部已确认 A.C.D. 探测员、战斗专家与战术指挥档案总览。',
    allFilter: '全部探员',
    searchPlaceholder: '搜索探员名称、定位或标签...',
    totalLabel: '已确认探员',
    emptyText: '未找到符合条件的 A.C.D. 探员。',
    resetText: '重置筛选',
  },
  TW: {
    backHome: '返回主頁',
    subtitle: '駐紮在新星市的全部已確認 A.C.D. 探測員、戰鬥專家與戰術指揮檔案總覽。',
    allFilter: '全部探員',
    searchPlaceholder: '搜尋探員名稱、定位或標籤...',
    totalLabel: '已確認探員',
    emptyText: '未找到符合條件的 A.C.D. 探員。',
    resetText: '重設篩選',
  },
  JP: {
    backHome: 'ホームへ戻る',
    subtitle: 'ノバ市に配備されている確認済みの A.C.D. エージェント、戦闘スペシャリスト、指揮官の公式名簿。',
    allFilter: 'すべて表示',
    searchPlaceholder: 'エージェント名、役割、タグで検索...',
    totalLabel: '確認済みエージェント',
    emptyText: '該当するエージェントが見つかりません。',
    resetText: 'フィルターをリセット',
  },
  KR: {
    backHome: '홈으로 돌아가기',
    subtitle: '노바 시티에 배치된 확인된 A.C.D. 요원, 전투 전문가 및 전술 지휘관 전체 명단입니다.',
    allFilter: '전체 요원',
    searchPlaceholder: '요원 이름, 역할 또는 태그 검색...',
    totalLabel: '확인된 요원',
    emptyText: '일치하는 A.C.D. 요원이 없습니다.',
    resetText: '필터 초기화',
  },
  DE: {
    backHome: 'ZURÜCK ZUR STARTSEITE',
    subtitle: 'Alle bestätigten A.C.D.-Agenten, Kampfspezialisten und taktischen Leiter in Nova City im Überblick.',
    allFilter: 'ALLE AGENTEN',
    searchPlaceholder: 'Agent, Rolle oder Tag suchen...',
    totalLabel: 'BESTÄTIGTE AGENTEN',
    emptyText: 'Keine passenden A.C.D.-Agenten gefunden.',
    resetText: 'FILTER ZURÜCKSETZEN',
  },
  FR: {
    backHome: 'RETOUR À L’ACCUEIL',
    subtitle: 'Tous les agents A.C.D. confirmés, spécialistes du combat et chefs tactiques déployés à Nova City.',
    allFilter: 'TOUS LES AGENTS',
    searchPlaceholder: 'Rechercher un agent, rôle ou tag...',
    totalLabel: 'AGENTS CONFIRMÉS',
    emptyText: 'Aucun agent A.C.D. correspondant trouvé.',
    resetText: 'RÉINITIALISER',
  },
  IT: {
    backHome: 'TORNA ALLA HOME',
    subtitle: 'Tutti gli agenti A.C.D. confermati, specialisti del combattimento e leader tattici operativi a Nova City.',
    allFilter: 'TUTTI GLI AGENTI',
    searchPlaceholder: 'Cerca nome agente, ruolo o tag...',
    totalLabel: 'AGENTI CONFERMATI',
    emptyText: 'Nessun agente A.C.D. corrispondente trovato.',
    resetText: 'AZZERA FILTRI',
  },
  RU: {
    backHome: 'НА ГЛАВНУЮ',
    subtitle: 'Полный реестр подтверждённых агентов A.C.D., боевых специалистов и командиров отрядов Нова-Сити.',
    allFilter: 'ВСЕ АГЕНТЫ',
    searchPlaceholder: 'Поиск по имени, роли или тегу...',
    totalLabel: 'ПОДТВЕРЖДЁННЫХ АГЕНТОВ',
    emptyText: 'Подходящие агенты A.C.D. не найдены.',
    resetText: 'СБРОСИТЬ ФИЛЬТРЫ',
  }
};

export function AgentsRosterPage() {
  const { t, lang } = useLanguage();
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const ui = ROSTER_UI[lang] || ROSTER_UI.EN;
  const charData = (typeof t('charactersData') === 'object' ? t('charactersData') : []) as any[];

  const roster = useMemo(() => {
    return BASE_ROSTER.map((base, i) => {
      const cd = charData[i] || {};
      return {
        ...base,
        name: cd.name || 'UNKNOWN',
        role: cd.role || 'Agent',
        type: cd.tags?.[1] || 'Agent',
        desc: cd.desc || 'Classified.',
        tags: (cd.tags || []) as string[]
      };
    });
  }, [charData]);

  const roleTypes = useMemo(() => {
    const types = Array.from(new Set(roster.map(c => c.type).filter(Boolean)));
    return ['ALL', ...types];
  }, [roster]);

  const filteredRoster = useMemo(() => {
    return roster.filter(char => {
      if (selectedType !== 'ALL' && char.type !== selectedType) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hitName = char.name.toLowerCase().includes(q);
        const hitRole = char.role.toLowerCase().includes(q);
        const hitDesc = char.desc.toLowerCase().includes(q);
        const hitTag = char.tags.some(tag => tag.toLowerCase().includes(q));
        if (!hitName && !hitRole && !hitDesc && !hitTag) return false;
      }
      return true;
    });
  }, [roster, selectedType, searchQuery]);

  return (
    <div className="bg-ananta-bg min-h-screen pt-[110px] pb-24">
      <div className="max-w-7xl mx-auto px-[5vw]">
        {/* Top Back Button */}
        <div className="mb-8">
          <a
            href="/"
            className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-md bg-ananta-bg3/90 border border-ananta-neon/35 text-white font-mono text-xs font-semibold tracking-[0.16em] uppercase shadow-[0_0_15px_rgba(0,229,255,0.08)] hover:border-ananta-neon hover:bg-ananta-neon/10 hover:text-ananta-neon hover:shadow-[0_0_24px_rgba(0,229,255,0.25)] active:scale-[0.98] transition-all duration-200 cursor-pointer select-none"
          >
            <span className="flex items-center justify-center w-6 h-6 rounded bg-ananta-neon/15 border border-ananta-neon/30 text-ananta-neon group-hover:bg-ananta-neon group-hover:text-black transition-all duration-200">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            </span>
            <span>{ui.backHome}</span>
          </a>
        </div>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-ananta-border">
          <div>
            <SectionLabel text={t('sections.charLabel')} />
            <SectionTitle text={t('sections.charTitle')} className="!mb-3" />
            <p className="text-ananta-muted text-sm max-w-2xl leading-relaxed">
              {ui.subtitle}
            </p>
          </div>

          <div className="inline-flex items-center gap-3 px-4 py-3 rounded-md bg-ananta-bg2 border border-ananta-border w-max">
            <Users className="w-4 h-4 text-ananta-neon" />
            <div className="font-mono text-xs tracking-wider uppercase text-ananta-muted">
              <span className="text-white font-bold text-base mr-2">{roster.length}</span>
              {ui.totalLabel}
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-2">
            {roleTypes.map(type => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3.5 py-2 rounded-md font-mono text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                  selectedType === type
                    ? 'bg-ananta-neon text-black shadow-[0_0_16px_rgba(0,229,255,0.35)]'
                    : 'bg-ananta-bg2 border border-ananta-border text-ananta-muted hover:text-white hover:border-ananta-neon/40'
                }`}
              >
                {type === 'ALL' ? ui.allFilter : type}
              </button>
            ))}
          </div>

          <div className="relative min-w-[260px] md:w-80">
            <Search className="w-4 h-4 text-ananta-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              className="w-full pl-10 pr-9 py-2.5 rounded-md bg-ananta-bg2 border border-ananta-border text-xs text-white font-mono placeholder:text-ananta-muted/60 focus:border-ananta-neon focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ananta-muted hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Agents Grid */}
        {filteredRoster.length === 0 ? (
          <div className="py-20 text-center rounded-lg border border-dashed border-ananta-border bg-ananta-bg2/40">
            <p className="font-mono text-sm text-ananta-muted mb-4">{ui.emptyText}</p>
            <button
              onClick={() => {
                setSelectedType('ALL');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-md border border-ananta-neon/40 text-ananta-neon font-mono text-xs uppercase tracking-wider hover:bg-ananta-neon/10 transition-colors cursor-pointer"
            >
              {ui.resetText}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRoster.map(char => (
              <a
                href={`/wiki/characters/${char.id}`}
                key={char.id}
                className="group flex flex-col bg-ananta-bg2 border border-ananta-border rounded-lg overflow-hidden transition-all duration-300 hover:border-ananta-neon/60 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(0,229,255,0.12)] focus:outline-none focus:border-ananta-neon"
              >
                <div
                  className="w-full aspect-[4/4.2] bg-ananta-bg3 relative overflow-hidden flex items-end justify-center char-portrait-bg"
                  style={{ '--tw-gradient-to': char.gradientTo } as React.CSSProperties}
                >
                  {char.image.endsWith('.mp4') ? (
                    <video
                      src={char.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
                    />
                  ) : (
                    <img
                      src={char.image}
                      alt={char.name}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=600&auto=format&fit=crop';
                      }}
                      className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
                    />
                  )}
                  <div className="char-gradient absolute inset-0" />

                  <span className={`absolute top-3.5 right-3.5 font-mono text-[0.6rem] tracking-[0.15em] uppercase px-2.5 py-1 border backdrop-blur-sm ${char.typeClass}`}>
                    {char.type}
                  </span>

                  <div className="relative z-10 w-full p-5 pt-10">
                    <h2 className="font-display text-2xl tracking-[0.06em] text-white group-hover:text-ananta-neon transition-colors">
                      {char.name}
                    </h2>
                    <div className="text-xs text-ananta-neon/80 font-mono tracking-[0.08em] uppercase mt-0.5">
                      {char.role}
                    </div>
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <p className="text-[0.82rem] text-ananta-muted leading-[1.7] mb-4">
                    {char.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {char.tags.map(tag => (
                      <span
                        key={tag}
                        className="font-mono text-[0.6rem] tracking-[0.1em] px-2 py-0.5 bg-ananta-neon/[0.08] border border-ananta-neon/20 text-ananta-neon uppercase rounded-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-3.5 border-t border-ananta-border/70 flex items-center justify-between font-mono text-[0.68rem] tracking-[0.12em] text-ananta-muted uppercase group-hover:text-ananta-neon transition-colors">
                    <span>{t('sections.viewLore')}</span>
                    <span className="flex items-center justify-center w-6 h-6 rounded bg-ananta-neon/10 border border-ananta-neon/25 text-ananta-neon group-hover:bg-ananta-neon group-hover:text-black transition-all duration-200">
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
