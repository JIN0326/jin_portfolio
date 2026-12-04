const workTabs = [...document.querySelectorAll(".work-tab")];

function selectWorkTab(selectedTab, moveFocus = false) {
  for (const tab of workTabs) {
    const isSelected = tab === selectedTab;
    tab.setAttribute("aria-selected", String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;

    const panel = document.getElementById(tab.getAttribute("aria-controls"));
    panel.hidden = !isSelected;
  }

  if (moveFocus) {
    selectedTab.focus();
  }
}

function selectWorkTabFromHash() {
  const hash = window.location.hash.slice(1);
  const tab = workTabs.find(
    (candidate) =>
      candidate.id === hash || candidate.getAttribute("aria-controls") === hash,
  );

  if (tab) {
    selectWorkTab(tab);
  }
}

for (const [index, tab] of workTabs.entries()) {
  tab.addEventListener("click", () => selectWorkTab(tab));
  tab.addEventListener("keydown", (event) => {
    let nextIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % workTabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + workTabs.length) % workTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = workTabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    selectWorkTab(workTabs[nextIndex], true);
  });
}

window.addEventListener("hashchange", selectWorkTabFromHash);
selectWorkTabFromHash();

const projectData = {
  "dw-infra-upgrade": {
    number: "15",
    title: "제조기업 A사 인프라 업그레이드",
    period: "2026년 9월 - 2026년 11월",
    summary: "CentOS 7.9 / Vertica 9.2에서 Ubuntu 14.04 중계 서버를 거쳐 Rocky Linux 8.10 / Vertica 25.4로 단계적으로 업그레이드했습니다.",
    tech: ["CentOS 7.9", "Ubuntu 14.04", "Rocky Linux 8.10", "Vertica 9.2 → 24.4 → 25.4", "CopyCluster", "VBR", "ETL"],
    environment: "기존 운영 환경: CentOS 7.9 / Vertica 9.2 · 중계 환경: Ubuntu 14.04 / Vertica 9.2 → 24.4 · 신규 운영 환경: Rocky Linux 8.10 / Vertica 25.4",
    workflowImage: {
      src: "project_img/15.png",
      alt: "CentOS 7.9 / Vertica 9.2에서 CopyCluster로 Ubuntu 14.04에 DB를 복제해 Vertica 9.2에서 24.4로 업그레이드하고, 다시 Rocky Linux 8.10으로 복제해 Vertica 25.4로 업그레이드하는 흐름도",
      title: "Upgrade Workflow",
      caption: "Vertica 호환 OS 버전에 맞춰 Ubuntu 14.04 중계 서버에서 Vertica를 9.2에서 24.4로 업그레이드한 뒤, Rocky Linux 8.10 환경으로 복제해 25.4까지 순차 업그레이드했습니다.",
    },
    role: [{
      title: "인프라 및 버전 업그레이드",
      details: [
        "CentOS 7.9 / Vertica 9.2 환경에서 Rocky Linux 8.10 / Vertica 25.4 환경으로 메이저 업그레이드",
        "OS와 Vertica 버전 호환성 제약을 해결하기 위해 Ubuntu 14.04 중계 서버를 활용한 2단계 CopyCluster 및 순차 업그레이드(9.2 → 24.4 → 25.4) 수행",
        "Schema, User, Role, ResourcePool, ConfigurationParameter, Procedure 및 전체 데이터를 무손실 이관",
      ],
    }],
    challenges: [{
      title: "CopyCluster 기반 고효율 이관",
      details: [
        "중간 스테이징 파일(Export/Dump) 생성 없이 노드 간 병렬 직접 전송(Direct Node-to-Node Transfer)으로 네트워크 대역폭 극대화",
        "테이블 정의, 파티션, 프로젝션 및 카탈로그 메타데이터를 대상 클러스터에 100% 동일하게 재현",
      ],
    }],
    impact: [{
      title: "핵심 성능 개선 성과",
      details: [
        "Vertica 풀백업(VBR) 소요 시간: 3시간 → 20분(약 89% 단축)",
        "메인 ETL 적재 소요 시간: 4시간 10~30분 → 3시간 7분(약 1시간 이상 단축)",
        "업그레이드 및 최적화 이후 BI 솔루션 전반의 조회 응답 속도 개선",
      ],
    }],
  },
  "marketing-aws-region": {
    number: "14",
    title: "글로벌 유통·마케팅 A사 AWS 리전 변경",
    period: "2026년 3월 - 2026년 4월",
    summary: "기존 AWS 해외 리전의 Vertica 환경을 서울 리전으로 이전 구축하고, 유효 데이터를 선별 이관해 운영 환경을 개선했습니다.",
    tech: ["AWS Marketplace Vertica AMI", "Management Console (MC)", "Connect & Export To Vertica", "Red Hat 7.5 → Amazon Linux 2023", "Vertica 12.0 → 25.1"],
    environment: "기존 환경: Red Hat 7.5 / Vertica 12.0 · 신규 서울 리전 환경: Amazon Linux 2023 / Vertica 25.1",
    workflowImage: {
      src: "project_img/14.png",
      alt: "Red Hat 7.5와 Vertica 12.0의 기존 클러스터에서 AWS Marketplace Vertica MC로 서울 리전에 Amazon Linux 2023과 Vertica 25.1 신규 클러스터를 구축하고, SQL 스크립트로 메타데이터를 적용한 뒤 Connect & Export To Vertica로 데이터를 직접 병렬 이관하는 흐름도",
      title: "Migration Workflow",
      caption: "서울 리전에 신규 Vertica 클러스터와 MC를 구축한 뒤, SQL 스크립트로 메타데이터·운영 정책을 적용하고 Connect & Export To Vertica로 필요한 데이터를 직접 이관했습니다.",
    },
    role: [{
      title: "클라우드 리전 마이그레이션 및 신규 구축",
      details: [
        "기존 AWS 해외 리전 환경을 국내(서울) 리전으로 이전 구축",
        "AWS Marketplace 기반 Vertica AMI를 활용하여 Management Console(MC) 세팅 및 신규 DB 클러스터 구축",
        "Schema, User, Role, ResourcePool, ConfigurationParameter, DataCollector 등 핵심 메타데이터·운영 정책을 SQL 스크립트로 추출·정제하여 신규 환경에 동일 적용",
      ],
    }],
    challenges: [{
      title: "Connect & Export To Vertica 기반 선별적 데이터 이관",
      details: [
        "중간 스테이징 파일(CSV/Parquet Export 후 COPY 적재) 없이 대상(Target) 클러스터에서 소스(Source) 클러스터로 직접 쿼리를 실행해 네트워크로 병렬 적재",
        "불필요한 과거·더미 데이터를 제외하고 유효 운영 데이터만 선별 이관하여 이관 리드타임 단축 및 신규 스토리지 점유율 최적화",
      ],
    }],
    impact: [{
      title: "핵심 성능 및 운영 개선 성과",
      details: [
        "국내 리전 전환을 통한 물리적 네트워크 레이턴시 해소 및 국내 BI 대시보드·배치 연동 응답 속도 개선",
        "유효 데이터 선별 이관을 통한 클라우드 스토리지 자원 효율화 및 인프라 운영 비용 절감",
        "메타데이터·파라미터 추출 스크립트화를 통한 수작업 휴먼 에러 방지 및 기존 워크로드 관리(ResourcePool) 정책 100% 재현",
      ],
    }],
  },
  "cloud-platform-a": {
    number: "13",
    title: "국내 클라우드 사업자 A 환경 신규 구축",
    period: "2025년 8월 - 2026년 2월",
    summary: "온프레미스 단독 서버 환경을 사내 프라이빗 클라우드로 이전하고, 대내·대외 운영·스테이징·개발용 6개 독립 클러스터를 구축했습니다.",
    tech: ["Red Hat 7.4 → 7.6", "Vertica 9.2.1-2 → 24.2.0-2", "Private Cloud", "Multi-Cluster", "Clean Load"],
    environment: "기존 환경: 온프레미스 단독 서버 / Red Hat 7.4 / Vertica 9.2.1-2 · 신규 환경: 사내 프라이빗 클라우드 / Red Hat 7.6 / Vertica 24.2.0-2 · 대내향 및 대외향 각 운영·스테이징·개발 클러스터",
    workflowImage: {
      src: "project_img/13.png",
      alt: "온프레미스 Red Hat 7.4와 Vertica 9.2에서 사내 프라이빗 클라우드의 Red Hat 7.6과 Vertica 24.2로 전환하는 흐름. 메타데이터 SQL 스크립트를 추출·적용하고 레거시 데이터 이관은 생략한 뒤 대내향과 대외향 각각 운영·스테이징·개발 환경을 신규 구성",
      title: "Migration Workflow",
      caption: "기존 환경의 핵심 메타데이터를 신규 클라우드 환경에 적용하고, 레거시 데이터 이관 없이 대내·대외 운영·스테이징·개발용 6개 클러스터를 구성했습니다.",
    },
    role: [{
      title: "사내 프라이빗 클라우드 이전 및 멀티 클러스터 구축",
      details: [
        "기존 온프레미스 단독 서버 환경에서 사내 프라이빗 클라우드 인프라로 전면 이전",
        "Red Hat 7.4 / Vertica 9.2.1-2에서 Red Hat 7.6 / Vertica 24.2.0-2 환경으로 OS 전환 및 5세대 메이저 업그레이드 수행",
        "서비스 영역 및 안정성 확보를 위해 대내향(운영·스테이징·개발) 및 대외향(운영·스테이징·개발) 총 6개 독립 클러스터 환경 설계·구축",
      ],
    }],
    challenges: [{
      title: "메타데이터 중심 클린 마이그레이션 및 환경별 정책 적용",
      details: [
        "과거 레거시 데이터 이관을 배제하고 신규 적재 파이프라인에 맞춰 초기 적재(Clean Load) 방식으로 데이터 재구성",
        "Schema, User, Role, ResourcePool, ConfigurationParameter 등 핵심 메타데이터를 추출해 Vertica 24.2 호환성을 검증한 후 적용",
        "대내·대외 워크로드 특성과 개발·스테이징·운영 단계별 요구 자원에 맞춰 ResourcePool 및 접속 권한(Grant/Role) 차등 설계",
      ],
    }],
    impact: [{
      title: "핵심 성능 및 운영 개선 성과",
      details: [
        "단독 서버를 대내·대외 각 3단계(운영·STG·DEV)로 구성된 6개 독립 클러스터 체계로 전환해 서비스 간 간섭 차단 및 배포 안정성 강화",
        "Vertica 9.2에서 24.2로 메이저 업그레이드해 보안 취약점을 해소하고 최신 쿼리 엔진·최적화 기능 확보",
        "사내 프라이빗 클라우드 전환으로 인프라 자원 유연성을 확보하고 멀티 클러스터 표준 운영 체계(CI/CD 및 관리 프로세스) 수립",
        "불필요한 레거시 데이터 이관 생략 및 메타데이터 선별 적용으로 6개 환경 구축 기간을 단축하고 클린 데이터 환경 확보",
      ],
    }],
  },
  "medical-cdw-b": {
    number: "12",
    title: "의료기관 D병원 CDW 구축",
    period: "2025년 8월",
    summary: "Ubuntu 24.04.2 / Vertica 25.1.0-5 기반 CDW 인프라를 신규 구축하고 설치·이전·운영 가이드와 쿼리 최적화 기술지원을 제공했습니다.",
    tech: ["Ubuntu 24.04.2", "Vertica 25.1.0-5", "Management Console", "CDW", "SQL", "Stored Procedure"],
    environment: "Ubuntu 24.04.2 / Vertica 25.1.0-5 기반의 Vertica CDW 신규 환경을 구축했습니다.",
    role: [{
      title: "신규 인프라 구축 및 산출물·가이드 표준화",
      details: [
        "Ubuntu 24.04.2 / Vertica 25.1.0-5 환경 신규 구축 및 Management Console(MC) 설치 가이드 제공",
        "납품·설치 산출물 작성 및 서버 이전 시 ReIP 가이드 제공으로 안정적인 인프라 운영 기반 마련",
      ],
    }],
    challenges: [{
      title: "기술지원 및 쿼리·운영 이슈 해결",
      details: [
        "프로젝션 재디자인, local temp table 사전 생성, calendar_hierarchy_day 적용 가이드를 제공해 분석 쿼리 최적화 지원",
        "통계 집계용 Stored Procedure 작성 지원",
        "데이터 타입(timestamp와 timestamp(6)), 문자 인코딩(ISUTF8) 관련 이슈 기술지원",
      ],
    }],
    impact: [{
      title: "핵심 운영 및 기술지원 성과",
      details: [
        "신규 구축부터 MC 세팅, ReIP·설치 산출물까지 일괄 지원해 운영 환경의 조기 안착에 기여",
        "인프라 스펙 제약(vxperf 저하), 데이터 타입·인코딩(ISUTF8)·프로젝션 이슈에 맞춤형 기술 가이드를 제공해 현업 분석 쿼리와 개발·운영 업무 병목 해소",
        "표준 가이드와 산출물을 문서화해 내부 운영 인력의 자립적 DB 관리 및 장애 대응 역량 강화",
      ],
    }],
  },
  "finance-dw-a": {
    number: "11",
    title: "제1금융권 A은행 통합 DW 구축",
    period: "2023년 5월 - 2024년 6월",
    summary: "분산 운영되던 이기종 DW 업무를 Vertica 통합 DW로 일원화하고, 클러스터를 18노드에서 54노드로 확장했습니다.",
    tech: ["Vertica 12.0.4-29", "Linux", "54-node cluster", "ILM", "Data Masking", "Projection Tuning"],
    environment: "Vertica 12.0.4-29 기반 통합 DW · 기존 18노드에서 54노드로 확장 · 대상 서버 RHEL 7.9 / 8.6",
    role: [{
      title: "이기종 DW 통합·업그레이드 및 대규모 클러스터 확장",
      details: [
        "기존 이기종 DW로 분산 운영되던 은행 핵심 분석 업무를 Vertica(12.0.4-29) 단일 통합 DW로 일원화 구축",
        "통합 데이터 증가와 대규모 분석 워크로드 수용을 위해 클러스터를 18노드에서 54노드(3배 규모)로 확장하고 분산 아키텍처 최적화",
      ],
    }],
    challenges: [{
      title: "데이터 수명주기(ILM)·보안 및 쿼리 튜닝",
      details: [
        "데이터 보존 주기와 조회 빈도에 따른 ILM(Information Lifecycle Management) 정책 적용으로 스토리지 계층화 및 운영 효율화",
        "금융권 컴플라이언스와 개인정보 보호 기준에 맞춘 데이터 마스킹(Data Masking) 체계 구현",
        "핵심 분석 쿼리 및 Projection 튜닝 수행",
      ],
    }],
    impact: [{
      title: "핵심 성능 및 운영 개선 성과",
      details: [
        "메인 배치 수행 시간: 40분 → 8분(약 80% 단축, 5배 성능 향상)",
        "이기종 DB 간 데이터 중복 관리와 분석 지연 문제를 통합 DW에서 해소하고, 54노드 확장으로 고동시성·대용량 쿼리 처리 안정성 확보",
        "ILM과 데이터 마스킹 적용으로 금융권 데이터 거버넌스·보안 요건을 충족하고 스토리지 자원 운영 효율 개선",
      ],
    }],
    workflowImage: {
      src: "project_img/11.png",
      alt: "18노드의 기존 이기종 Source DB를 Vertica 통합, ILM 정책, Data Masking, 분석 쿼리 튜닝을 거쳐 54노드 Vertica 12.0 Target DW로 전환하는 흐름도. 메인 배치 시간은 40분에서 8분으로 단축",
      title: "DW Consolidation Workflow",
      caption: "이기종 Source DB를 Vertica 통합 DW로 일원화하고, ILM·Data Masking·쿼리 튜닝을 적용해 18노드에서 54노드로 확장했습니다.",
    },
  },
  "finance-project-one-b": {
    number: "10",
    title: "국내 주요 B은행 프로젝트 ONE 구축",
    period: "2022년 12월 - 2023년 4월",
    summary: "사전 PoC로 기술 적합성과 안정성을 검증해 본 사업 수주에 연계하고, 컴퓨팅 리소스를 독립 확장할 수 있는 RHEL 8.4 / Vertica 12.0 기반 EON 모드 분석 DW를 구축했습니다.",
    tech: ["RHEL 8.4", "Vertica 12.0", "EON Mode", "Python", "Management Console", "S3"],
    environment: "RHEL 8.4 / Vertica 12.0 기반 EON 모드 클러스터 · 오브젝트 스토리지와 컴퓨트 자원을 분리한 아키텍처",
    role: [{
      title: "PoC 검증을 통한 사업 수주 및 EON 모드 구축",
      details: [
        "사전 PoC 수행으로 기술적 적합성과 안정성을 검증해 본 사업 수주에 연계",
        "RHEL 8.4 / Vertica 12.0 환경에 스토리지·컴퓨트 분리(SC 분리) 아키텍처인 Vertica EON 모드 구축",
        "클라우드 이코노믹스의 종적 워크로드 요구에 대응해 컴퓨팅 리소스만 독립적으로 확장할 수 있는 아키텍처 적용",
      ],
    }],
    workflowImage: {
      src: "project_img/10.png",
      alt: "여러 Vertica 노드가 각각 로컬 depot을 보유하고, 공통 스토리지(Communal Storage)에 연결되는 EON Mode 아키텍처",
      title: "EON Mode Architecture",
      caption: "컴퓨팅 리소스와 공통 스토리지를 분리해 워크로드 요구에 따라 컴퓨팅 리소스만 독립적으로 확장할 수 있습니다.",
    },
    challenges: [{
      title: "모니터링 자동화 및 물리 구조·용량 진단 체계 구성",
      details: [
        "스토리지 사용량 점검 및 추이 추적을 위한 Python 기반 모니터링 코드 작성·활용",
        "Vertica Management Console(MC)을 활용해 클러스터 전반의 리소스·상태·성능 모니터링 체계 운영",
        "테이블·프로젝션 용량 및 물리 속성 점검 쿼리를 구축하고 점검 지표 표준화",
      ],
    }],
    impact: [{
      title: "핵심 사업 및 운영 개선 성과",
      details: [
        "PoC 단계에서 요구사항과 아키텍처를 검증해 본 구축 사업 수주 달성",
        "EON 모드와 Python·MC 기반 모니터링을 결합해 오브젝트 스토리지(S3 등) 중심 환경의 용량·상태를 상시 가시화",
        "용량·분산·통계 지표를 통합 점검해 미최적 프로젝션, 미갱신 통계, 불균형 분산 등 잠재 병목을 사전에 식별할 기반 마련",
      ],
    }],
  },
  "telecom-migdb": {
    number: "09",
    title: "국내 통신사 A사 Vertica MIGDB 전환",
    period: "2023년 2월",
    summary: "기존 데이터를 Vertica 신규 DB로 이관해 분석 업무 성능을 개선했습니다.",
    tech: ["Vertica", "Migration", "Linux", "Tuning"],
    environment: "Vertica 신규 MIGDB와 기존 데이터 소스 간 이관 및 검증 환경입니다.",
    role: ["기존 데이터의 신규 Vertica DB 이관", "데이터 적재 및 정합성 검증", "이관 후 조회 및 기본 운영 상태 점검"],
    challenges: ["기존 데이터와 신규 DB 간 호환성 검토", "이관 후 분석 조회가 안정적으로 수행되도록 검증"],
    impact: "정확한 수치형 성과는 담당 범위와 지표 검증 후 반영할 예정입니다.",
  },
  "public-dw-a": {
    number: "08",
    title: "공공기관 A DW 구축",
    period: "2023년 2월",
    summary: "공공 데이터를 통합 관리하고 분석을 지원하는 Vertica DW를 구축했습니다.",
    tech: ["Vertica", "DW", "Linux"],
    environment: "Vertica 기반 공공 데이터 통합 및 분석 DW 환경입니다.",
    role: ["Vertica DW 구축 및 기본 데이터베이스 구성", "데이터 적재 대상 검토 및 이관", "조회 및 운영 상태 검증"],
    challenges: ["다양한 공공 업무 데이터를 통합 관리할 구조 검토", "신규 구축 후 안정적인 분석 환경 확보"],
    impact: "정확한 수치형 성과는 담당 범위와 지표 검증 후 반영할 예정입니다.",
  },
  "marketing-eon-rebuild": {
    number: "07",
    title: "글로벌 유통·마케팅 A사 Vertica EON 모드 재구축",
    period: "2022년 11월",
    summary: "글로벌 유통·마케팅 데이터 분석을 위해 SC 분리 아키텍처 기반 EON 모드로 재구축했습니다.",
    tech: ["Vertica", "EON Mode", "Linux", "Storage Container"],
    environment: "Subcluster 분리 구조를 기반으로 한 Vertica EON Mode 환경입니다.",
    role: ["EON Mode 재구축 및 SC 분리 환경 구성", "데이터베이스 및 스토리지 연동 검토", "재구축 후 운영 및 조회 상태 점검"],
    challenges: ["기존 환경을 EON Mode의 SC 분리 구조로 전환", "데이터와 연산 분리에 따른 안정적인 운영 구성"],
    impact: "정확한 수치형 성과는 담당 범위와 지표 검증 후 반영할 예정입니다.",
  },
  "tertiary-hospital-a": {
    number: "06",
    title: "의료기관 C병원 통합 CDW 구축",
    period: "2022년 10월",
    summary: "방대한 임상 데이터를 Vertica 기반으로 최적화해 고성능 통합 CDW를 구축했습니다.",
    tech: ["Vertica", "CDW", "Linux", "Tuning"],
    environment: "대용량 임상 데이터 적재 및 분석을 위한 Vertica CDW 환경입니다.",
    role: ["Vertica CDW 신규 구축 참여", "임상 데이터 적재 구조 및 검증", "조회 성능과 운영 상태 점검"],
    challenges: ["방대한 임상 데이터를 안정적으로 통합 적재", "통합 분석 환경의 조회 및 운영 안정성 확보"],
    impact: "정확한 수치형 성과는 담당 범위와 지표 검증 후 반영할 예정입니다.",
  },
  "telecom-eon-migration": {
    number: "05",
    title: "국내 통신사 A사 Vertica EON 모드 전환",
    period: "2022년 9월",
    summary: "데이터와 연산 자원이 결합된 기존 ENT 모드를 컴퓨팅과 스토리지가 분리된 EON 모드로 전환했습니다.",
    tech: ["Vertica", "ENT Mode", "EON Mode", "Linux", "Migration"],
    environment: "ENT에서 EON으로 전환하는 Vertica 데이터베이스 아키텍처 환경입니다.",
    role: ["ENT/EON 모드 차이 분석 및 전환 절차 수행", "데이터베이스 구조와 이관 검증", "전환 후 서비스 상태와 조회 동작 점검"],
    challenges: ["연산과 스토리지 분리 구조로 안전하게 전환", "전환 후 데이터 정합성과 운영 안정성 검증"],
    impact: "정확한 수치형 성과는 담당 범위와 지표 검증 후 반영할 예정입니다.",
  },
  "life-insurance-c": {
    number: "04",
    title: "국내 생명보험사 A사 금융서비스 DW 구축",
    period: "2022년 5월",
    summary: "금융서비스 데이터를 Vertica로 분석·처리하는 고성능 DW를 구축했습니다.",
    tech: ["Vertica", "Finance", "DW", "Linux"],
    environment: "Vertica 기반 금융 데이터 분석 및 처리 DW 환경입니다.",
    role: ["금융서비스 분석 DW 구축 참여", "데이터 적재 및 검증 절차 수행", "기본 조회 및 운영 상태 점검"],
    challenges: ["금융 업무 데이터의 안정적인 통합 및 적재", "신규 DW의 분석 처리 환경 안정화"],
    impact: "정확한 수치형 성과는 담당 범위와 지표 검증 후 반영할 예정입니다.",
  },
  "tertiary-hospital-b": {
    number: "03",
    title: "의료기관 B병원 통합 CDW 구축",
    period: "2022년 4월",
    summary: "의료 데이터를 분석에 최적화하고 Vertica 기반 통합 CDW를 구축했습니다.",
    tech: ["Vertica", "CDW", "Healthcare", "Linux"],
    environment: "Vertica 기반 의료 분석 통합 CDW 환경입니다.",
    role: ["통합 CDW 구축 및 데이터베이스 환경 구성", "의료 데이터 적재 및 검증", "운영 전 조회와 상태 점검"],
    challenges: ["의료 데이터를 분석에 적합한 구조로 통합", "대용량 데이터 적재와 안정적인 조회 환경 확보"],
    impact: "정확한 수치형 성과는 담당 범위와 지표 검증 후 반영할 예정입니다.",
  },
  "medical-cdw-c": {
    number: "02",
    title: "의료기관 A병원 통합 CDW 구축",
    period: "2022년 2월",
    summary: "의료 데이터를 통합해 신속한 의사결정을 지원하는 통합 CDW를 Vertica로 구축했습니다.",
    tech: ["Vertica", "CDW", "Healthcare", "Linux"],
    environment: "Vertica 기반 의료 통합 데이터 분석 CDW 환경입니다.",
    role: ["CDW 신규 구축 및 데이터베이스 구성", "의료 데이터 적재와 검증", "운영 전 데이터 조회 및 상태 점검"],
    challenges: ["서로 다른 의료 데이터를 통합하는 구조 설계", "신속한 의사결정을 지원하는 조회 환경 안정화"],
    impact: "정확한 수치형 성과는 담당 범위와 지표 검증 후 반영할 예정입니다.",
  },
  "finance-mydata-c": {
    number: "01",
    title: "제1금융권 A은행 마이데이터 구축",
    period: "2021년 9월 - 2021년 12월",
    summary: "대규모 금융 거래 데이터 처리를 위한 Vertica 기반 고성능 분석 환경을 구축했습니다.",
    tech: ["Vertica", "Finance", "MyData", "Linux", "Big Data"],
    environment: "Vertica 기반 대규모 금융 거래 데이터 분석 환경입니다.",
    role: ["고성능 분석 환경 구축 참여", "대용량 금융 거래 데이터 적재 검증", "기본 조회 및 데이터베이스 운영 상태 점검"],
    challenges: ["대규모 금융 거래 데이터를 안정적으로 처리", "마이데이터 분석 환경의 초기 적재와 조회 안정화"],
    impact: "정확한 수치형 성과는 담당 범위와 지표 검증 후 반영할 예정입니다.",
  },
};

function setProjectDetailList(element, items) {
  if (!element) return;
  element.replaceChildren();
  for (const item of items) {
    const li = document.createElement("li");
    if (typeof item === "string") {
      li.textContent = item;
    } else {
      const title = document.createElement("strong");
      title.className = "detail-list-group-title";
      title.textContent = item.title;
      const sublist = document.createElement("ul");
      sublist.className = "detail-list-sublist";
      for (const detail of item.details) {
        const subitem = document.createElement("li");
        subitem.textContent = detail;
        sublist.append(subitem);
      }
      li.append(title, sublist);
    }
    element.append(li);
  }
}

const projectTitle = document.getElementById("project-title");
if (projectTitle) {
  const projectId = new URLSearchParams(window.location.search).get("id");
  const project = projectData[projectId];

  if (!project) {
    document.title = "Project Not Found | JIN";
    projectTitle.textContent = "Project not found";
  } else {
    document.title = `${project.title} | JIN`;
    document.getElementById("project-kicker").textContent = `PROJECT ${project.number} · DATA ENGINEERING`;
    projectTitle.textContent = project.title;
    document.getElementById("project-period").textContent = project.period;
    document.getElementById("project-summary").textContent = project.summary;
    document.getElementById("project-environment").textContent = project.environment;
    if (project.workflowImage) {
      const workflowSection = document.getElementById("project-workflow");
      const workflowImage = document.getElementById("project-workflow-image");
      workflowImage.src = project.workflowImage.src;
      workflowImage.alt = project.workflowImage.alt;
      document.getElementById("project-workflow-title").textContent = project.workflowImage.title;
      document.getElementById("project-workflow-caption").textContent = project.workflowImage.caption;
      workflowSection.hidden = false;
    }
    const projectImpact = document.getElementById("project-impact");
    const projectImpactList = document.getElementById("project-impact-list");
    if (Array.isArray(project.impact)) {
      projectImpact.hidden = true;
      projectImpactList.hidden = false;
      setProjectDetailList(projectImpactList, project.impact);
    } else {
      projectImpact.textContent = project.impact;
    }
    setProjectDetailList(document.getElementById("project-role"), project.role);
    setProjectDetailList(document.getElementById("project-challenges"), project.challenges);

    const techList = document.getElementById("project-tech");
    for (const item of project.tech) {
      const li = document.createElement("li");
      li.textContent = item;
      techList.append(li);
    }
  }
}
