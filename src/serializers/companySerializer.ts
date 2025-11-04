export class CompanySerializer {
  // id?: number;
  company_name!: string;
  ceo_name!: string;

  constructor(data: any) {
    // this.id = data.id;
    this.company_name = data.company_name;
    this.ceo_name = data.ceo_name;
  }

  static serialize(company: any) {
    return {
      // id: company.id,
      company_name: company.company_name,
      ceo_name: company.ceo_name,
      // createdAt: company.createdAt,
      // updatedAt: company.updatedAt,
    };
  }

  static deserialize(reqBody: any) {
    return new CompanySerializer(reqBody);
  }
}
