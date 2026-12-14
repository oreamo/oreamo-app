package com.oreamo.core.security;

import java.util.List;
import java.util.Optional;

import com.oreamo.authority.ActionService;
import com.oreamo.authority.model.ActionCode;
import com.oreamo.authority.model.ActionsSearch;
import com.oreamo.authority.model.RoleAction;
import com.oreamo.common.model.BatchOperation;
import com.oreamo.user.model.SessionUser;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class Authorizer {

    private static final String AUTHENTICATION_FAILURE_MESSAGE =
            "[Authorizer] Authorization failed because user is not authenticated.";

    private static final String AUTHORIZATION_FAILURE_MESSAGE =
            "[Authorizer] Authorization failed because user is not authorized.";

    private final ActionService actionService;

    public void authorize(ActionCode actionCode) {
        String roleCode = Optional.ofNullable(SecurityContextHolder.getContext().getAuthentication())
                .map(Authentication::getPrincipal)
                .map(SessionUser.class::cast)
                .orElseThrow(() -> new IllegalArgumentException(AUTHENTICATION_FAILURE_MESSAGE))
                .getRoleCode();

        List<RoleAction> roleActions = actionService.getRoleActions(ActionsSearch.ofEnabledRoleCode(roleCode));

        boolean isNotAuthorized = roleActions.stream().noneMatch(roleAction -> roleAction.isGranted(actionCode));
        if (isNotAuthorized) {
            throw new AccessDeniedException(AUTHORIZATION_FAILURE_MESSAGE);
        }
    }

    public void authorize(
            BatchOperation batchOperation, ActionCode createAction, ActionCode updateAction, ActionCode deleteAction) {
        if (batchOperation.hasSaveTargets()) {
            authorize(createAction);
        }

        if (batchOperation.hasUpdateTargets()) {
            authorize(updateAction);
        }

        if (batchOperation.hasDeleteTargets()) {
            authorize(deleteAction);
        }
    }
}
