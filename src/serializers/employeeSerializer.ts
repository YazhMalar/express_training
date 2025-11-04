export class EmployeeSerializer {
  name!: string;
  phone!: string;
  company_id!: number;
  designation?: string;
  password?: string;

  constructor(data: any) {
    this.name = data.name;
    this.phone = data.phone;
    this.company_id = data.company_id;
    this.designation = data.designation;
    this.password = data.password;
  }

  static serialize(employee: any) {
    return {
      name: employee.name,
      phone: employee.phone,
      company_id: employee.company_id,
      designation: employee.designation,
      password: employee.password,
    };
  }

  static deserialize(reqBody: any) {
    return new EmployeeSerializer(reqBody);
  }
}
