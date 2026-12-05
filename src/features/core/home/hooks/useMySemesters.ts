import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "~/queryKeys";
import { myCoursesService } from "~/services/my-courses.service";

const useMySemesters = () => {
  return useQuery({
    queryKey: queryKeys.core.myCourses.semesters,
    queryFn: () => myCoursesService.getMySemesters(),
  });
};

export default useMySemesters;
