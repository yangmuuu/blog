---
title: test
slug: "9c5ee90a"
published: 2026-12-17T11:02:09+08:00
description: ''
image: ''
tags: []
category: ''
draft: false
lang: ''
---

## test

这是测试的文章。

test

这是测试的文章。

## test

这是测试的文章。

> 测试

- 哈哈哈
- 哈哈
- 哈哈



<!--more-->


## 

## test

这是测试的文章。

## test

这是测试的文章。

### 测试

111

## Hono API 接口测试

<p id="api-result">正在请求 API...</p>

<button id="api-refresh">重新请求</button>

<script>
    async function getRandomMessage() {
        try {
            const response = await fetch(
                'https://api.yizhijianjia.workers.dev/api/random'
            );

            const result = await response.json();

            document.getElementById('api-result').textContent = result.data;
        } catch (error) {
            document.getElementById('api-result').textContent = '请求失败';
        }
    }

    document.getElementById('api-refresh').onclick = getRandomMessage;

    getRandomMessage();
</script>
