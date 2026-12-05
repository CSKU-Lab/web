import { BaseService } from "~/services/base.service";
import type { PaginationRequestParams } from "~/types/pagination";
import type { MyCourse, MySemester } from "~/types/core-course";

export type GetMyCoursesPaginationParams = PaginationRequestParams<MyCourse> & {
  semester_id?: string;
};

class MyCoursesService extends BaseService {
  constructor() {
    super("/my-courses");
  }

  async getMyCourses(params: GetMyCoursesPaginationParams) {
    return this._getPagination<MyCourse>(params, `/`);
  }

  async getMySemesters() {
    const res = await this.api.get<{ data: MySemester[] }>(
      `${this._baseURL}/semesters`,
    );
    return res.data.data;
  }
}

export const myCoursesService = new MyCoursesService();
