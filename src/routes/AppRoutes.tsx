import { ReactNode } from "react";
import { Route, Routes } from "react-router-dom";

import { DashboardLayout } from "../components/layout/DashboardLayout";

import Dashboard from "../pages/Dashboard";
import Customers from "../pages/Customers";
import CreateCustomer from "../pages/CreateCustomer";
import EditCustomer from "../pages/EditCustomer";
import WorkOrders from "../pages/WorkOrders";
import CreateWorkOrder from "../pages/CreateWorkOrder";
import EditWorkOrder from "../pages/EditWorkOrder";
import WorkOrderDetails from "../pages/WorkOrderDetails";
import Invoices from "../pages/Invoices";
import InvoiceDetails from "../pages/InvoiceDetails";

interface LayoutProps {
    title: string;
    children: ReactNode;
}

function Layout({ title, children }: LayoutProps) {
    return (
        <DashboardLayout title={title}>
            {children}
        </DashboardLayout>
    );
}

export default function AppRoutes() {
    return (
        <Routes>
            <Route
                path="/"
                element={
                    <Layout title="Dashboard">
                        <Dashboard />
                    </Layout>
                }
            />

            <Route
                path="/customers"
                element={
                    <Layout title="Customers">
                        <Customers />
                    </Layout>
                }
            />

            <Route
                path="/customers/new"
                element={
                    <Layout title="Add Customer">
                        <CreateCustomer />
                    </Layout>
                }
            />

            <Route
                path="/customers/:id/edit"
                element={
                    <Layout title="Edit Customer">
                        <EditCustomer />
                    </Layout>
                }
            />

            <Route
                path="/work-orders"
                element={
                    <Layout title="Work Orders">
                        <WorkOrders />
                    </Layout>
                }
            />

            <Route
                path="/work-orders/new"
                element={
                    <Layout title="Create Work Order">
                        <CreateWorkOrder />
                    </Layout>
                }
            />

            <Route
                path="/work-orders/:id/edit"
                element={
                    <Layout title="Edit Work Order">
                        <EditWorkOrder />
                    </Layout>
                }
            />

            <Route
                path="/work-orders/:id"
                element={
                    <Layout title="Work Order Details">
                        <WorkOrderDetails />
                    </Layout>
                }
            />

            <Route
                path="/invoices"
                element={
                    <Layout title="Invoices">
                        <Invoices />
                    </Layout>
                }
            />

            <Route
                path="/invoices/:id"
                element={
                    <Layout title="Invoice Details">
                        <InvoiceDetails />
                    </Layout>
                }
            />
        </Routes>
    );
}