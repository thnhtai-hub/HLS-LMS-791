
export enum Role {
  GIANG_VIEN = "GIÁO VIÊN",
  TRO_GIANG = "TRỢ GIẢANG",
  QUAN_TRI = "QUẢN TRỊ VIÊN",
  ADMIN = "ADMIN",
  HOC_SINH = "HỌC SINH",
  PHU_HUYNH = "PHỤ HUYNH",
}

export interface DetailedSubStep {
  title: string;
  performers: Role[];
  why: string;
  note: string;
  demoUrl?: string;
}

export interface Step {
  id: string;
  title: string;
  description: string;
  performers: Role[];
  why: string;
  note: string;
  detailedSubSteps?: DetailedSubStep[];
  actionButton?: {
    text: string;
    url: string;
  };
  additionalButtons?: {
    text: string;
    url: string;
  }[];
}

export interface SectionData {
  id:string;
  phase: string;
  task: string;
  highlightedTaskWords?: string[];
  steps: Step[];
}