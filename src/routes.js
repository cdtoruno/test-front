import { createRouter, createWebHistory } from "vue-router";
import LoginPage from "./components/LoginPage.vue";
import HomePage from "./components/HomePage.vue";
import ManageUsers from "./components/admin/ManageUsers.vue";
import UploadFiles from "./components/analist/UploadFiles.vue";
import ScenarioCreator from "./components/analist/ScenarioCreator.vue";
import ConfigureShocks from "./components/analist/ConfigureShocks.vue";
import ReviewReports from "./components/analist/ReviewReports.vue";
import ChangePassword from "./components/ChangePassword.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomePage,
  },
  {
    path: "/login",
    name: "login",
    component: LoginPage,
  },
  {
    path: "/admin/manage-users",
    name: "manage-users",
    component: ManageUsers,
  },
  {
    path: "/analist/upload-files",
    name: "upload-files",
    component: UploadFiles,
  },
  {
    path: "/analist/scenario-creator",
    name: "scenario-creator",
    component: ScenarioCreator,
  },
  {
    path: "/analist/configure-shocks",
    name: "configure-shocks",
    component: ConfigureShocks,
  },
  {
    path: "/analist/change-password",
    name: "analist-change-password",
    component: ChangePassword,
  },
  {
    path: "/regulator/review-reports",
    name: "review-reports",
    component: ReviewReports,
  },
  {
    path: "/regulator/change-password",
    name: "regulator-change-password",
    component: ChangePassword,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
