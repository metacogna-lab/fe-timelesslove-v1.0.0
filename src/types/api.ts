export type paths = {
    "/api/v1/auth/register/adult": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Register Adult
         * @description Register a new adult user (self-signup).
         *
         *     Creates a new family unit if this is the first user.
         */
        post: operations["register_adult_api_v1_auth_register_adult_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/register/teen": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Register Teen
         * @description Register a new teenager user (self-signup).
         *
         *     Creates a new family unit if this is the first user.
         */
        post: operations["register_teen_api_v1_auth_register_teen_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/register/grandparent": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Register Grandparent
         * @description Register a new grandparent user (self-signup).
         *
         *     Creates a new family unit if this is the first user.
         */
        post: operations["register_grandparent_api_v1_auth_register_grandparent_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/register/child": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Register Child
         * @description Register a child user via invitation token.
         *
         *     Child accounts are typically created by adults via invitation.
         */
        post: operations["register_child_api_v1_auth_register_child_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/provision/child": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Provision Child
         * @description Provision a child account (Adult only).
         *
         *     Generates username and password for child account.
         */
        post: operations["provision_child_api_v1_auth_provision_child_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/register/pet": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Register Pet
         * @description Create a pet profile (Adult or Grandparent only).
         *
         *     Pet profiles don't require authentication - they're read-only.
         */
        post: operations["register_pet_api_v1_auth_register_pet_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Login
         * @description Login with email and password.
         *
         *     Authenticates with Supabase Auth and returns custom JWT tokens.
         */
        post: operations["login_api_v1_auth_login_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Refresh Token
         * @description Refresh access token using refresh token.
         *
         *     Implements token rotation - issues new refresh token and revokes old one.
         */
        post: operations["refresh_token_api_v1_auth_refresh_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/invites": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Invite
         * @description Create a new invitation (Adult or Grandparent only).
         *
         *     Generates a secure token and returns an invitation link.
         */
        post: operations["create_invite_api_v1_invites_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/invites/{token}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Validate Invite
         * @description Validate an invitation token.
         *
         *     Returns invitation details if valid, error message if invalid.
         */
        get: operations["validate_invite_api_v1_invites__token__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/invites/{token}/accept": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Accept Invite
         * @description Accept an invitation and create user account.
         *
         *     Validates the invitation token, creates user account with pre-assigned role,
         *     and marks invitation as accepted.
         */
        post: operations["accept_invite_api_v1_invites__token__accept_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/memories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Memories
         * @description List memories for the user's family unit.
         */
        get: operations["list_memories_api_v1_memories_get"];
        put?: never;
        /**
         * Create Memory Endpoint
         * @description Create a new memory with media references.
         *
         *     Frontend should upload files to Supabase Storage first, then call this endpoint
         *     with the storage paths.
         */
        post: operations["create_memory_endpoint_api_v1_memories_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/memories/{memory_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Memory
         * @description Get memory details with media.
         */
        get: operations["get_memory_api_v1_memories__memory_id__get"];
        /**
         * Update Memory Endpoint
         * @description Update a memory.
         */
        put: operations["update_memory_endpoint_api_v1_memories__memory_id__put"];
        post?: never;
        /**
         * Delete Memory Endpoint
         * @description Delete a memory.
         */
        delete: operations["delete_memory_endpoint_api_v1_memories__memory_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/memories/{memory_id}/media": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Add Media To Memory
         * @description Add media to an existing memory.
         */
        post: operations["add_media_to_memory_api_v1_memories__memory_id__media_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/memories/{memory_id}/media/{media_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Remove Media From Memory
         * @description Remove media from a memory.
         */
        delete: operations["remove_media_from_memory_api_v1_memories__memory_id__media__media_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/storage/upload-url": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Upload Url
         * @description Generate signed URL for uploading media to Supabase Storage.
         *
         *     The frontend will use this URL to upload files directly to Supabase Storage,
         *     then call the memory registration endpoint with the storage path.
         */
        post: operations["create_upload_url_api_v1_storage_upload_url_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/storage/access-url": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Create Access Url
         * @description Generate signed URL for accessing media from Supabase Storage.
         *
         *     Used to retrieve media files with time-limited access.
         */
        get: operations["create_access_url_api_v1_storage_access_url_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/storage/media/{media_id}/url": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Media Url
         * @description Get signed URL for a specific media file by media ID.
         *
         *     Fetches the media record and generates a signed URL for access.
         */
        get: operations["get_media_url_api_v1_storage_media__media_id__url_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/feed": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Feed
         * @description Get paginated memory feed with engagement-based ordering.
         *
         *     Supports filtering by status, user, tags, date range, and search query.
         *     Results are ordered by feed score (time + engagement) by default.
         */
        get: operations["get_feed_api_v1_feed_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/feed/memories/{memory_id}/reactions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Reactions
         * @description Get all reactions for a memory.
         */
        get: operations["get_reactions_api_v1_feed_memories__memory_id__reactions_get"];
        put?: never;
        /**
         * Create Reaction
         * @description Create a reaction to a memory.
         *
         *     Supported emojis: 👍, ❤️, 😂, 😮, 😢, 🎉, 🔥, 💯
         *     Each user can have one reaction per emoji type per memory.
         */
        post: operations["create_reaction_api_v1_feed_memories__memory_id__reactions_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/feed/memories/{memory_id}/reactions/{reaction_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Delete Reaction
         * @description Delete a reaction.
         *
         *     Users can only delete their own reactions.
         */
        delete: operations["delete_reaction_api_v1_feed_memories__memory_id__reactions__reaction_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/feed/memories/{memory_id}/comments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Comments
         * @description Get comments for a memory.
         *
         *     Returns top-level comments with nested replies if include_replies=true.
         */
        get: operations["get_comments_api_v1_feed_memories__memory_id__comments_get"];
        put?: never;
        /**
         * Create Comment
         * @description Create a comment on a memory.
         *
         *     Supports threaded comments via parent_comment_id.
         *     Maximum nesting depth: 3 levels.
         */
        post: operations["create_comment_api_v1_feed_memories__memory_id__comments_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/feed/memories/{memory_id}/comments/{comment_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update Comment
         * @description Update a comment.
         *
         *     Users can only update their own comments.
         */
        put: operations["update_comment_api_v1_feed_memories__memory_id__comments__comment_id__put"];
        post?: never;
        /**
         * Delete Comment
         * @description Soft-delete a comment.
         *
         *     Users can delete their own comments, or adults can delete any comment in their family.
         */
        delete: operations["delete_comment_api_v1_feed_memories__memory_id__comments__comment_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Health
         * @description Health check endpoint.
         *
         *     Returns API status and optionally database connectivity status.
         *     Does not require authentication for monitoring/load balancer use.
         */
        get: operations["health_api_v1_health_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/adaptor/v1/auth/register/adult": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Register Adult
         * @description Register adult user.
         */
        post: operations["register_adult_adaptor_v1_auth_register_adult_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/adaptor/v1/auth/register/teen": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Register Teen
         * @description Register teen user.
         */
        post: operations["register_teen_adaptor_v1_auth_register_teen_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/adaptor/v1/auth/register/grandparent": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Register Grandparent
         * @description Register grandparent user.
         */
        post: operations["register_grandparent_adaptor_v1_auth_register_grandparent_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/adaptor/v1/memories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Memories
         * @description List memories.
         */
        get: operations["list_memories_adaptor_v1_memories_get"];
        put?: never;
        /**
         * Create Memory
         * @description Create memory.
         */
        post: operations["create_memory_adaptor_v1_memories_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/adaptor/v1/memories/{memory_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Memory
         * @description Get memory by ID.
         */
        get: operations["get_memory_adaptor_v1_memories__memory_id__get"];
        /**
         * Update Memory
         * @description Update memory.
         */
        put: operations["update_memory_adaptor_v1_memories__memory_id__put"];
        post?: never;
        /**
         * Delete Memory
         * @description Delete memory.
         */
        delete: operations["delete_memory_adaptor_v1_memories__memory_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/adaptor/v1/feed": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Feed
         * @description Get feed.
         */
        get: operations["get_feed_adaptor_v1_feed_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/adaptor/v1/feed/memories/{memory_id}/reactions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Reactions
         * @description Get reactions for memory.
         */
        get: operations["get_reactions_adaptor_v1_feed_memories__memory_id__reactions_get"];
        put?: never;
        /**
         * Create Reaction
         * @description Create reaction.
         */
        post: operations["create_reaction_adaptor_v1_feed_memories__memory_id__reactions_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/adaptor/v1/feed/memories/{memory_id}/reactions/{reaction_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Delete Reaction
         * @description Delete reaction.
         */
        delete: operations["delete_reaction_adaptor_v1_feed_memories__memory_id__reactions__reaction_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/adaptor/v1/feed/memories/{memory_id}/comments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Comments
         * @description Get comments for memory.
         */
        get: operations["get_comments_adaptor_v1_feed_memories__memory_id__comments_get"];
        put?: never;
        /**
         * Create Comment
         * @description Create comment.
         */
        post: operations["create_comment_adaptor_v1_feed_memories__memory_id__comments_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/adaptor/v1/storage/upload-url": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Upload Url
         * @description Get upload URL.
         */
        post: operations["create_upload_url_adaptor_v1_storage_upload_url_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/adaptor/v1/storage/access-url": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Create Access Url
         * @description Get access URL.
         */
        get: operations["create_access_url_adaptor_v1_storage_access_url_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/adaptor/v1/storage/media/{media_id}/url": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Media Url
         * @description Get media URL by ID.
         */
        get: operations["get_media_url_adaptor_v1_storage_media__media_id__url_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/adaptor/v1/invites": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Invite
         * @description Create invitation.
         */
        post: operations["create_invite_adaptor_v1_invites_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/adaptor/v1/invites/{token}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Validate Invite
         * @description Validate invitation token.
         */
        get: operations["validate_invite_adaptor_v1_invites__token__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/adaptor/v1/invites/{token}/accept": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Accept Invite
         * @description Accept invitation.
         */
        post: operations["accept_invite_adaptor_v1_invites__token__accept_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Root
         * @description Root endpoint.
         */
        get: operations["root__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Health
         * @description Health check endpoint.
         */
        get: operations["health_health_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
};
export type webhooks = Record<string, never>;
export type components = {
    schemas: {
        /**
         * AcceptInviteRequest
         * @description Accept invitation request.
         */
        AcceptInviteRequest: {
            /**
             * Email
             * Format: email
             */
            email: string;
            /** Password */
            password: string;
            /** Display Name */
            display_name: string;
        };
        /**
         * AccessUrlResponse
         * @description Response with access URL.
         */
        AccessUrlResponse: {
            /** Access Url */
            access_url: string;
            /** Expires In */
            expires_in: number;
        };
        /**
         * AddMediaRequest
         * @description Add media to memory request schema.
         */
        AddMediaRequest: {
            /** Storage Path */
            storage_path: string;
            /** File Name */
            file_name: string;
            /** Mime Type */
            mime_type: string;
            /** File Size */
            file_size: number;
        };
        /**
         * AdultRegisterRequest
         * @description Adult registration request.
         */
        AdultRegisterRequest: {
            /**
             * Email
             * Format: email
             */
            email: string;
            /** Password */
            password: string;
            /** Display Name */
            display_name: string;
            /** Family Name */
            family_name?: string | null;
        };
        /**
         * ChildProvisionRequest
         * @description Child account provisioning request (Adult only).
         */
        ChildProvisionRequest: {
            /** Display Name */
            display_name: string;
            /** Email */
            email?: string | null;
        };
        /**
         * ChildProvisionResponse
         * @description Child provisioning response schema.
         */
        ChildProvisionResponse: {
            /** User Id */
            user_id: string;
            /** Username */
            username: string;
            /** Password */
            password: string;
            /** Display Name */
            display_name: string;
            /** Family Unit Id */
            family_unit_id: string;
            /**
             * Message
             * @default Credentials provided. Store securely. Password cannot be retrieved.
             */
            message: string;
        };
        /**
         * CommentResponse
         * @description Response schema for a comment.
         */
        CommentResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Memory Id
             * Format: uuid
             */
            memory_id: string;
            /**
             * User Id
             * Format: uuid
             */
            user_id: string;
            /** Parent Comment Id */
            parent_comment_id?: string | null;
            /** Content */
            content: string;
            /** Created At */
            created_at: string;
            /** Updated At */
            updated_at: string;
            /** Deleted At */
            deleted_at?: string | null;
            /**
             * Reply Count
             * @default 0
             */
            reply_count: number;
            /** Replies */
            replies?: components["schemas"]["CommentResponse"][];
        };
        /**
         * CreateCommentRequest
         * @description Request schema for creating a comment.
         */
        CreateCommentRequest: {
            /** Content */
            content: string;
            /** Parent Comment Id */
            parent_comment_id?: string | null;
        };
        /**
         * CreateInviteRequest
         * @description Create invitation request schema.
         */
        CreateInviteRequest: {
            /**
             * Email
             * Format: email
             */
            email: string;
            /**
             * Role
             * @description Role must be one of: adult, teen, child, grandparent
             */
            role: string;
        };
        /**
         * CreateMemoryRequest
         * @description Create memory request schema.
         */
        CreateMemoryRequest: {
            /** Title */
            title?: string | null;
            /** Description */
            description?: string | null;
            /** Memory Date */
            memory_date?: string | null;
            /** Location */
            location?: string | null;
            /** Tags */
            tags?: string[];
            /**
             * Status
             * @default draft
             */
            status: string;
            /** Media */
            media?: components["schemas"]["MediaReference"][];
        };
        /**
         * CreateReactionRequest
         * @description Request schema for creating a reaction.
         */
        CreateReactionRequest: {
            /** Emoji */
            emoji: string;
        };
        /**
         * FeedResponse
         * @description Response schema for paginated feed.
         */
        FeedResponse: {
            /** Items */
            items: components["schemas"]["MemoryFeedItem"][];
            /** Pagination */
            pagination: {
                [key: string]: unknown;
            };
            /** Total Count */
            total_count?: number | null;
            /** Has More */
            has_more: boolean;
        };
        /**
         * FrontendAuthRequest
         * @description Frontend authentication request schema.
         */
        FrontendAuthRequest: {
            /**
             * Email
             * Format: email
             */
            email: string;
            /** Password */
            password: string;
            /** Display Name */
            display_name: string;
            /** Family Name */
            family_name?: string | null;
        };
        /**
         * FrontendCommentRequest
         * @description Frontend comment creation request.
         */
        FrontendCommentRequest: {
            /** Content */
            content: string;
            /** Parent Comment Id */
            parent_comment_id?: string | null;
        };
        /**
         * FrontendInviteRequest
         * @description Frontend invitation request schema.
         */
        FrontendInviteRequest: {
            /**
             * Email
             * Format: email
             */
            email: string;
            /** Role */
            role: string;
        };
        /**
         * FrontendMemoryRequest
         * @description Frontend memory creation/update request schema.
         */
        FrontendMemoryRequest: {
            /** Title */
            title?: string | null;
            /** Description */
            description?: string | null;
            /** Memory Date */
            memory_date?: string | null;
            /** Location */
            location?: string | null;
            /** Tags */
            tags?: string[] | null;
            /**
             * Status
             * @default draft
             */
            status: string;
            /** Media */
            media?: {
                [key: string]: unknown;
            }[] | null;
        };
        /**
         * FrontendReactionRequest
         * @description Frontend reaction creation request.
         */
        FrontendReactionRequest: {
            /** Emoji */
            emoji: string;
        };
        /**
         * GrandparentRegisterRequest
         * @description Grandparent registration request.
         */
        GrandparentRegisterRequest: {
            /**
             * Email
             * Format: email
             */
            email: string;
            /** Password */
            password: string;
            /** Display Name */
            display_name: string;
            /** Family Name */
            family_name?: string | null;
        };
        /** HTTPValidationError */
        HTTPValidationError: {
            /** Detail */
            detail?: components["schemas"]["ValidationError"][];
        };
        /**
         * InviteResponse
         * @description Invitation response schema.
         */
        InviteResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Email
             * Format: email
             */
            email: string;
            /** Role */
            role: string;
            /** Token */
            token: string;
            /** Invite Link */
            invite_link: string;
            /**
             * Expires At
             * Format: date-time
             */
            expires_at: string;
            /** Status */
            status: string;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
        };
        /**
         * LoginRequest
         * @description Login request schema.
         */
        LoginRequest: {
            /**
             * Email
             * Format: email
             */
            email: string;
            /** Password */
            password: string;
        };
        /**
         * MediaReference
         * @description Media reference for memory creation.
         */
        MediaReference: {
            /** Storage Path */
            storage_path: string;
            /** File Name */
            file_name: string;
            /** Mime Type */
            mime_type: string;
            /** File Size */
            file_size: number;
        };
        /**
         * MediaResponse
         * @description Media response schema.
         */
        MediaResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Memory Id
             * Format: uuid
             */
            memory_id: string;
            /** Storage Path */
            storage_path: string;
            /** Storage Bucket */
            storage_bucket: string;
            /** File Name */
            file_name: string;
            /** Mime Type */
            mime_type: string;
            /** File Size */
            file_size: number;
            /** Width */
            width?: number | null;
            /** Height */
            height?: number | null;
            /** Duration */
            duration?: number | null;
            /** Thumbnail Path */
            thumbnail_path?: string | null;
            /** Processing Status */
            processing_status: string;
            /** Created At */
            created_at: string;
            /** Updated At */
            updated_at: string;
        };
        /**
         * MemoryFeedItem
         * @description A single memory item in the feed.
         */
        MemoryFeedItem: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * User Id
             * Format: uuid
             */
            user_id: string;
            /**
             * Family Unit Id
             * Format: uuid
             */
            family_unit_id: string;
            /** Title */
            title?: string | null;
            /** Description */
            description?: string | null;
            /** Memory Date */
            memory_date?: string | null;
            /** Location */
            location?: string | null;
            /** Tags */
            tags?: string[];
            /** Status */
            status: string;
            /** Created At */
            created_at: string;
            /** Updated At */
            updated_at: string;
            /** Media */
            media?: {
                [key: string]: unknown;
            }[];
            /**
             * Reaction Count
             * @default 0
             */
            reaction_count: number;
            /**
             * Comment Count
             * @default 0
             */
            comment_count: number;
            /** Reactions By Emoji */
            reactions_by_emoji?: {
                [key: string]: number;
            };
            /** User Reactions */
            user_reactions?: string[];
            /** Top Comments */
            top_comments?: components["schemas"]["CommentResponse"][];
            /**
             * Feed Score
             * @default 0
             */
            feed_score: number;
        };
        /**
         * MemoryResponse
         * @description Memory response schema.
         */
        MemoryResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * User Id
             * Format: uuid
             */
            user_id: string;
            /**
             * Family Unit Id
             * Format: uuid
             */
            family_unit_id: string;
            /** Title */
            title?: string | null;
            /** Description */
            description?: string | null;
            /** Memory Date */
            memory_date?: string | null;
            /** Location */
            location?: string | null;
            /** Tags */
            tags?: string[];
            /** Status */
            status: string;
            /** Created At */
            created_at: string;
            /** Updated At */
            updated_at: string;
            /** Modified By */
            modified_by?: string | null;
            /** Media */
            media?: {
                [key: string]: unknown;
            }[];
        };
        /**
         * PetRegisterRequest
         * @description Pet profile creation request.
         */
        PetRegisterRequest: {
            /** Display Name */
            display_name: string;
            /** Avatar Url */
            avatar_url?: string | null;
        };
        /**
         * PetRegisterResponse
         * @description Pet profile creation response schema.
         */
        PetRegisterResponse: {
            /** Pet Id */
            pet_id: string;
            /** Display Name */
            display_name: string;
            /** Family Unit Id */
            family_unit_id: string;
            /**
             * Message
             * @default Pet profile created. Email notification simulated.
             */
            message: string;
        };
        /**
         * ReactionResponse
         * @description Response schema for a reaction.
         */
        ReactionResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Memory Id
             * Format: uuid
             */
            memory_id: string;
            /**
             * User Id
             * Format: uuid
             */
            user_id: string;
            /** Emoji */
            emoji: string;
            /** Created At */
            created_at: string;
            /** Updated At */
            updated_at: string;
        };
        /**
         * RefreshTokenRequest
         * @description Refresh token request schema.
         */
        RefreshTokenRequest: {
            /** Refresh Token */
            refresh_token: string;
        };
        /**
         * RegisterResponse
         * @description Registration response schema.
         */
        RegisterResponse: {
            /** User Id */
            user_id: string;
            /** Email */
            email: string;
            /** Role */
            role: string;
            /** Family Unit Id */
            family_unit_id: string;
            tokens: components["schemas"]["TokenResponse"];
        };
        /**
         * TeenRegisterRequest
         * @description Teenager registration request.
         */
        TeenRegisterRequest: {
            /**
             * Email
             * Format: email
             */
            email: string;
            /** Password */
            password: string;
            /** Display Name */
            display_name: string;
            /** Family Name */
            family_name?: string | null;
        };
        /**
         * TokenResponse
         * @description Token response schema.
         */
        TokenResponse: {
            /** Access Token */
            access_token: string;
            /** Refresh Token */
            refresh_token: string;
            /**
             * Token Type
             * @default bearer
             */
            token_type: string;
            /** Expires In */
            expires_in: number;
        };
        /**
         * UpdateCommentRequest
         * @description Request schema for updating a comment.
         */
        UpdateCommentRequest: {
            /** Content */
            content: string;
        };
        /**
         * UpdateMemoryRequest
         * @description Update memory request schema.
         */
        UpdateMemoryRequest: {
            /** Title */
            title?: string | null;
            /** Description */
            description?: string | null;
            /** Memory Date */
            memory_date?: string | null;
            /** Location */
            location?: string | null;
            /** Tags */
            tags?: string[] | null;
            /** Status */
            status?: string | null;
        };
        /**
         * UploadUrlRequest
         * @description Request for upload URL generation.
         */
        UploadUrlRequest: {
            /**
             * Memory Id
             * Format: uuid
             */
            memory_id: string;
            /** File Name */
            file_name: string;
            /** Mime Type */
            mime_type: string;
        };
        /**
         * UploadUrlResponse
         * @description Response with upload URL.
         */
        UploadUrlResponse: {
            /** Upload Url */
            upload_url: string;
            /** Storage Path */
            storage_path: string;
            /** Expires In */
            expires_in: number;
        };
        /**
         * ValidateInviteResponse
         * @description Invite validation response schema.
         */
        ValidateInviteResponse: {
            /** Valid */
            valid: boolean;
            invite?: components["schemas"]["InviteResponse"] | null;
            /** Message */
            message?: string | null;
        };
        /** ValidationError */
        ValidationError: {
            /** Location */
            loc: (string | number)[];
            /** Message */
            msg: string;
            /** Error Type */
            type: string;
        };
        /**
         * UploadUrlRequest
         * @description Upload URL request.
         */
        adapters__api__storage__UploadUrlRequest: {
            /**
             * Memory Id
             * Format: uuid
             */
            memory_id: string;
            /** File Name */
            file_name: string;
            /** Mime Type */
            mime_type: string;
        };
        /**
         * AcceptInviteRequest
         * @description Accept invitation request schema.
         */
        app__schemas__invite__AcceptInviteRequest: {
            /**
             * Email
             * Format: email
             */
            email: string;
            /** Password */
            password: string;
            /** Display Name */
            display_name: string;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
};
export type $defs = Record<string, never>;
export interface operations {
    register_adult_api_v1_auth_register_adult_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AdultRegisterRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RegisterResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    register_teen_api_v1_auth_register_teen_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TeenRegisterRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RegisterResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    register_grandparent_api_v1_auth_register_grandparent_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GrandparentRegisterRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RegisterResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    register_child_api_v1_auth_register_child_post: {
        parameters: {
            query: {
                invite_token: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TeenRegisterRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RegisterResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    provision_child_api_v1_auth_provision_child_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ChildProvisionRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChildProvisionResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    register_pet_api_v1_auth_register_pet_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PetRegisterRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PetRegisterResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    login_api_v1_auth_login_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LoginRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TokenResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    refresh_token_api_v1_auth_refresh_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RefreshTokenRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TokenResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_invite_api_v1_invites_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateInviteRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["InviteResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    validate_invite_api_v1_invites__token__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ValidateInviteResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    accept_invite_api_v1_invites__token__accept_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["app__schemas__invite__AcceptInviteRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["InviteResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_memories_api_v1_memories_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
                status?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MemoryResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_memory_endpoint_api_v1_memories_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateMemoryRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MemoryResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_memory_api_v1_memories__memory_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MemoryResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_memory_endpoint_api_v1_memories__memory_id__put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateMemoryRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MemoryResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_memory_endpoint_api_v1_memories__memory_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    add_media_to_memory_api_v1_memories__memory_id__media_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AddMediaRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MediaResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_media_from_memory_api_v1_memories__memory_id__media__media_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
                media_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_upload_url_api_v1_storage_upload_url_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UploadUrlRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UploadUrlResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_access_url_api_v1_storage_access_url_get: {
        parameters: {
            query: {
                /** @description Storage path to the media file */
                storage_path: string;
                /** @description URL expiration in seconds */
                expires_in?: number | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AccessUrlResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_media_url_api_v1_storage_media__media_id__url_get: {
        parameters: {
            query?: {
                /** @description URL expiration in seconds */
                expires_in?: number | null;
            };
            header?: never;
            path: {
                media_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AccessUrlResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_feed_api_v1_feed_get: {
        parameters: {
            query?: {
                status?: string | null;
                user_id?: string | null;
                tags?: string | null;
                memory_date_from?: string | null;
                memory_date_to?: string | null;
                search_query?: string | null;
                order_by?: string;
                order_direction?: string;
                page?: number;
                page_size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["FeedResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_reactions_api_v1_feed_memories__memory_id__reactions_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReactionResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_reaction_api_v1_feed_memories__memory_id__reactions_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateReactionRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReactionResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_reaction_api_v1_feed_memories__memory_id__reactions__reaction_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
                reaction_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_comments_api_v1_feed_memories__memory_id__comments_get: {
        parameters: {
            query?: {
                include_replies?: boolean;
                limit?: number | null;
            };
            header?: never;
            path: {
                memory_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommentResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_comment_api_v1_feed_memories__memory_id__comments_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateCommentRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommentResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_comment_api_v1_feed_memories__memory_id__comments__comment_id__put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
                comment_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateCommentRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommentResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_comment_api_v1_feed_memories__memory_id__comments__comment_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
                comment_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    health_api_v1_health_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    register_adult_adaptor_v1_auth_register_adult_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FrontendAuthRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    register_teen_adaptor_v1_auth_register_teen_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FrontendAuthRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    register_grandparent_adaptor_v1_auth_register_grandparent_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FrontendAuthRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_memories_adaptor_v1_memories_get: {
        parameters: {
            query?: {
                status?: string | null;
                page?: number;
                page_size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_memory_adaptor_v1_memories_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FrontendMemoryRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_memory_adaptor_v1_memories__memory_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_memory_adaptor_v1_memories__memory_id__put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FrontendMemoryRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_memory_adaptor_v1_memories__memory_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_feed_adaptor_v1_feed_get: {
        parameters: {
            query?: {
                status?: string | null;
                user_id?: string | null;
                tags?: string | null;
                search_query?: string | null;
                order_by?: string;
                order_direction?: string;
                page?: number;
                page_size?: number;
                memory_date_from?: string | null;
                memory_date_to?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_reactions_adaptor_v1_feed_memories__memory_id__reactions_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_reaction_adaptor_v1_feed_memories__memory_id__reactions_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FrontendReactionRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_reaction_adaptor_v1_feed_memories__memory_id__reactions__reaction_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
                reaction_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_comments_adaptor_v1_feed_memories__memory_id__comments_get: {
        parameters: {
            query?: {
                include_replies?: boolean;
                limit?: number | null;
            };
            header?: never;
            path: {
                memory_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_comment_adaptor_v1_feed_memories__memory_id__comments_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memory_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FrontendCommentRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_upload_url_adaptor_v1_storage_upload_url_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["adapters__api__storage__UploadUrlRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_access_url_adaptor_v1_storage_access_url_get: {
        parameters: {
            query: {
                /** @description Storage path to the media file */
                storage_path: string;
                /** @description URL expiration in seconds */
                expires_in?: number | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_media_url_adaptor_v1_storage_media__media_id__url_get: {
        parameters: {
            query?: {
                /** @description URL expiration in seconds */
                expires_in?: number | null;
            };
            header?: never;
            path: {
                media_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_invite_adaptor_v1_invites_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FrontendInviteRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    validate_invite_adaptor_v1_invites__token__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    accept_invite_adaptor_v1_invites__token__accept_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AcceptInviteRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    root__get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    health_health_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
}
