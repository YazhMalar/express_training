"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompanySerializer = void 0;
class CompanySerializer {
    // id?: number;
    company_name;
    constructor(data) {
        // this.id = data.id;
        this.company_name = data.company_name;
    }
    static serialize(company) {
        return {
            // id: company.id,
            company_name: company.company_name,
            // createdAt: company.createdAt,
            // updatedAt: company.updatedAt,
        };
    }
    static deserialize(reqBody) {
        return new CompanySerializer(reqBody);
    }
}
exports.CompanySerializer = CompanySerializer;
