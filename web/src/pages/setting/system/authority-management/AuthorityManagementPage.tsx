import { useSearchPagination } from "@/hooks/useSearchPagination";
import { ActionSearch, Role, RoleSearch } from "@/models/authority-model";
import { PageLayout } from "@/pages/_components/PageLayout";
import { ActionGrid } from "@/pages/setting/system/authority-management/_components/ActionGrid";
import { RoleGrid } from "@/pages/setting/system/authority-management/_components/RoleGrid";
import { RoleSearchForm } from "@/pages/setting/system/authority-management/_components/RoleSearchForm";
import { useActions } from "@/resources/authority/useActions";
import { useRoles } from "@/resources/authority/useRoles";

export function AuthorityManagementPage() {
  const {
    searchValue: roleSearchValue,
    pagination: rolePagination,
    handleSearchValueChange: handleRoleSearchValueChange,
    handlePageChange: handleRolePageChange,
  } = useSearchPagination<RoleSearch>({
    roleName: "",
    defaultPageSize: 10,
  });

  const {
    searchValue: actionSearchValue,
    pagination: actionPagination,
    handleSearchValueChange: handleActionSearchValueChange,
    handlePageChange: handleActionPageChange,
  } = useSearchPagination<ActionSearch>();

  const { data: rolesPageInfo, fetch: fetchRoles } = useRoles({
    roleSearchValue,
    rolePagination,
  });

  const { data: actionsPageInfo } = useActions({
    actionSearchValue,
    actionPagination,
  });

  const handleRoleRefresh = () => {
    fetchRoles();
  };

  const handleRoleSelected = (role: Role) => {
    handleActionSearchValueChange({ roleCode: role.roleCode });
  };

  return (
    <PageLayout>
      <RoleSearchForm
        onSearch={handleRoleSearchValueChange}
        onRefresh={handleRoleRefresh}
      />
      <PageLayout.Row grow>
        <PageLayout.Column>
          <RoleGrid
            rowData={rolesPageInfo?.list}
            pageInfo={rolesPageInfo}
            onRoleSelected={handleRoleSelected}
            onPaginationChange={handleRolePageChange}
          />
        </PageLayout.Column>
        <PageLayout.Column>
          <ActionGrid
            rowData={actionsPageInfo?.list}
            pageInfo={actionsPageInfo}
            onPaginationChange={handleActionPageChange}
          />
        </PageLayout.Column>
      </PageLayout.Row>
    </PageLayout>
  );
}
