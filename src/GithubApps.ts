/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

import {
  CreateGithubAppData,
  CreateGithubAppPayload,
  DeleteGithubAppData,
  DeleteGithubAppError,
  DeleteGithubAppParams,
  ListGithubAppsData,
  LoadBranchesData,
  LoadBranchesParams,
  LoadRepositoriesData,
  LoadRepositoriesParams,
  UpdateGithubAppData,
  UpdateGithubAppParams,
  UpdateGithubAppPayload,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class GithubApps<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description List all GitHub apps.
   *
   * @tags GitHub Apps
   * @name ListGithubApps
   * @summary List
   * @request GET:/github-apps
   * @secure
   */
  listGithubApps = (params: RequestParams = {}) =>
    this.request<
      ListGithubAppsData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
    >({
      path: `/github-apps`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Create a new GitHub app.
   *
   * @tags GitHub Apps
   * @name CreateGithubApp
   * @summary Create GitHub App
   * @request POST:/github-apps
   * @secure
   */
  createGithubApp = (
    data: CreateGithubAppPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      CreateGithubAppData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example {"name":["The name field is required."],"api_url":["The api url field is required.","The api url format is invalid."]} */
          errors?: Record<string, string[]>;
          /** @example "Validation error." */
          message?: string;
        }
    >({
      path: `/github-apps`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Fetch repositories from GitHub for a given GitHub app.
   *
   * @tags GitHub Apps
   * @name LoadRepositories
   * @summary Load Repositories for a GitHub App
   * @request GET:/github-apps/{github_app_id}/repositories
   * @secure
   */
  loadRepositories = (
    { githubAppId, ...query }: LoadRepositoriesParams,
    params: RequestParams = {},
  ) =>
    this.request<
      LoadRepositoriesData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/github-apps/${githubAppId}/repositories`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Fetch branches from GitHub for a given repository.
   *
   * @tags GitHub Apps
   * @name LoadBranches
   * @summary Load Branches for a GitHub Repository
   * @request GET:/github-apps/{github_app_id}/repositories/{owner}/{repo}/branches
   * @secure
   */
  loadBranches = (
    { githubAppId, owner, repo, ...query }: LoadBranchesParams,
    params: RequestParams = {},
  ) =>
    this.request<
      LoadBranchesData,
      | {
          /** @example "Invalid token." */
          message?: string;
        }
      | {
          /** @example "Unauthenticated." */
          message?: string;
        }
      | {
          /** @example "Resource not found." */
          message?: string;
        }
    >({
      path: `/github-apps/${githubAppId}/repositories/${owner}/${repo}/branches`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Delete a GitHub app if it's not being used by any applications.
   *
   * @tags GitHub Apps
   * @name DeleteGithubApp
   * @summary Delete GitHub App
   * @request DELETE:/github-apps/{github_app_id}
   * @secure
   */
  deleteGithubApp = (
    { githubAppId, ...query }: DeleteGithubAppParams,
    params: RequestParams = {},
  ) =>
    this.request<DeleteGithubAppData, DeleteGithubAppError>({
      path: `/github-apps/${githubAppId}`,
      method: "DELETE",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * @description Update an existing GitHub app.
   *
   * @tags GitHub Apps
   * @name UpdateGithubApp
   * @summary Update GitHub App
   * @request PATCH:/github-apps/{github_app_id}
   * @secure
   */
  updateGithubApp = (
    { githubAppId, ...query }: UpdateGithubAppParams,
    data: UpdateGithubAppPayload,
    params: RequestParams = {},
  ) =>
    this.request<
      UpdateGithubAppData,
      void | {
        /** @example {"name":["The name field is required."],"api_url":["The api url field is required.","The api url format is invalid."]} */
        errors?: Record<string, string[]>;
        /** @example "Validation error." */
        message?: string;
      }
    >({
      path: `/github-apps/${githubAppId}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}
