"use client";
// 这个组件必须在浏览器里运行：
// useState / useEffect 是客户端 Hook，document 和 IntersectionObserver 也是浏览器 API。

import { useEffect, useState } from "react";
// useEffect：组件挂载后做副作用（这里用来监听滚动）
// useState：保存当前高亮的是哪个导航项

// 左侧导航的配置。
// id 必须和首页里的 <section id="about">、<section id="articles"> 对上。
// label 是显示在导航里的文字。
const sections = [
  { id: "about", label: "About" },
  { id: "articles", label: "Articles" },
];

export default function HomeNav() {
  // active 保存当前高亮的 section id，初始值是 "about"。
  // setActive 用来更新它；active 一变，下面 JSX 里的 className 就跟着变。
  const [active, setActive] = useState("about");

  // 组件挂载后执行一次：
  // 找到 about / articles 两个 section，监听它们什么时候滚进视口中间。
  useEffect(() => {
    // 1. 根据 id 找到页面里真实的 DOM 节点。
    //    map 之后类型是 (HTMLElement | null)[]
    //    filter 去掉 null，并用类型谓词把结果收窄成 HTMLElement[]。
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);

    // 2. 创建 IntersectionObserver：
    //    元素进入 / 离开观察区域时，会调用这个回调。
    const observer = new IntersectionObserver(
      (entries) => {
        // entries 是这次发生变化的元素列表
        entries.forEach((entry) => {
          // isIntersecting 为 true：元素进入了观察区域
          if (entry.isIntersecting) {
            // entry.target 就是被观察的 section，id 是 "about" 或 "articles"
            setActive(entry.target.id);
          }
        });
      },
      {
        // 观察区域不是整个视口，而是中间一条窄带：
        // 顶部切掉 30%，底部切掉 55%，剩下大约 30%~45% 的高度。
        // 这样元素滚到中间偏上时才算“当前区块”，高亮不会乱跳。
        rootMargin: "-30% 0px -55% 0px",
      }
    );

    // 3. 开始观察每一个 section
    elements.forEach((element) => observer.observe(element));

    // 4. 组件卸载时停止观察，避免 observer 一直留在内存里
    return () => observer.disconnect();
  }, []);
  // 空依赖数组 []：只在组件第一次挂载时执行一次。
  // 如果 sections 以后会动态变化，这里要把 sections 放进依赖数组。

  return (
    // 整个导航区域；aria-label 方便读屏软件识别
    <nav className="mt-24" aria-label="Sections">
      <ul className="space-y-8">
        {/* 遍历配置，生成 About / Articles 两项 */}
        {sections.map((section) => (
          // key 是给 React 做列表 diff 用的，不会传给组件
          <li key={section.id}>
            {/* href="#about" / "#articles"，点击后跳到对应 section */}
            <a href={`#${section.id}`} className="group flex items-center gap-4">
              {/* 左边那条横线：
                  active 时更长、更亮；否则短、灰，悬停时变长 */}
              <span
                className={`h-px transition-all duration-300 ${
                  active === section.id
                    ? "w-24 bg-slate-200"
                    : "w-10 bg-slate-600 group-hover:w-24 group-hover:bg-slate-200"
                }`}
              />
              {/* 导航文字：active 时亮，否则灰，悬停变亮 */}
              <span
                className={`font-mono text-xs uppercase tracking-[0.2em] transition ${
                  active === section.id
                    ? "text-slate-200"
                    : "text-slate-500 group-hover:text-slate-200"
                }`}
              >
                {section.label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
