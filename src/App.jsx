import React from "react";
import Router from "./router";
import MainLayout from "./layouts/MainLayout";


export default function App() {
  return (
    <MainLayout>
      <Router />
    </MainLayout>
  );
}

