import { readFileSync } from "node:fs";

type Post = {
platform: string;
account: string;
postUrl: string;
hashtag: string;
sponsorUrl: string;
code: string;
media: string;
};

const post = JSON.parse(readFileSync("POST.json", "utf8")) as Post;

const checks: Array<[boolean, string]> = [
[post.platform === "X", "platform harus X"],
[post.account === "@sigitadityop", "account harus @sigitadityop"],
[/^https:\/\/x\.com\/sigitadityop\/status\/\d+$/.test(post.postUrl), "postUrl harus URL status X live"],
[post.hashtag === "#1PromptArt", "hashtag harus #1PromptArt"],
[post.sponsorUrl === "https://1prompt.art", "sponsorUrl harus https://1prompt.art"],
[post.code === "makefun-radio-signpost-stadium", "code harus kode resmi makefun"],
[post.media.includes("video"), "media harus video native"],
];

for (const [ok, message] of checks) {
if (!ok) throw new Error(message);
}

console.log("POST.json valid:", post.postUrl);
