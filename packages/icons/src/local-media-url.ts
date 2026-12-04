import { withHomarrBasePath } from "@homarr/common/base-path";

export const createLocalImageUrl = (id: string) => withHomarrBasePath(`/api/user-medias/${id}`);
export const createLocalMediaUrl = createLocalImageUrl;
