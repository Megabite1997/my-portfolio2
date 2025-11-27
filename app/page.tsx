"use client";

import {
  ApiOutlined,
  CloudServerOutlined,
  CodeOutlined,
  GithubOutlined,
  LinkedinOutlined,
  MailOutlined,
} from "@ant-design/icons";
import {
  Button,
  Card,
  Col,
  Layout,
  Menu,
  Row,
  Space,
  Tag,
  Timeline,
  Typography,
} from "antd";
import {
  SiAmazon,
  SiAngular,
  SiAwslambda,
  SiExpress,
  SiGoland,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";

const { Header, Content, Footer } = Layout;
const { Title, Paragraph, Text } = Typography;
const frontendSkills = [
  "JavaScript",
  "React",
  "Next.js",
  "TypeScript",
  "Vue",
  "Angular",
];

const backendSkills = [
  "Node.js",
  "Express.js",
  "MongoDB",
  "Golang",
  "PostgreSQL",
];

const infraSkills = [
  "AWS ECR",
  "LightSail",
  "CloudFront",
  "WAF",
  "DynamoDB",
  "Secrets Manager",
];

const getFrontendIcon = (skill: string) => {
  switch (skill) {
    case "JavaScript":
      return <SiJavascript className="text-yellow-300" />;
    case "TypeScript":
      return <SiTypescript className="text-sky-300" />;
    case "React":
      return <SiReact className="text-cyan-300" />;
    case "Next.js":
      return <SiNextdotjs className="text-slate-200" />;
    case "Vue":
      return <SiVuedotjs className="text-emerald-300" />;
    case "Angular":
      return <SiAngular className="text-red-300" />;
    default:
      return <CodeOutlined />;
  }
};

const getBackendIcon = (skill: string) => {
  switch (skill) {
    case "Node.js":
      return <SiJavascript className="text-emerald-300" />;
    case "Express.js":
      return <SiExpress className="text-slate-200" />;
    case "Golang":
      return <SiGoland className="text-sky-300" />;
    case "MongoDB":
      return <SiMongodb className="text-emerald-300" />;
    case "PostgreSQL":
      return <SiPostgresql className="text-sky-300" />;
    default:
      return <ApiOutlined />;
  }
};

const getInfraIcon = (skill: string) => {
  switch (skill) {
    case "AWS ECR":
    case "CloudFront":
    case "WAF":
    case "Secrets Manager":
      return <SiAmazon className="text-emerald-300" />;
    case "LightSail":
      return <SiAwslambda className="text-amber-300" />;
    case "DynamoDB":
      return <SiMongodb className="text-sky-300" />;
    default:
      return <CloudServerOutlined />;
  }
};

export default function Home() {
  return (
    <Layout className="min-h-screen bg-slate-50">
      <Header className="flex items-center justify-between bg-slate-900 text-slate-50 backdrop-blur border-b border-slate-900/60 px-4 lg:px-12">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#22c55e]" />
          <span className="text-sm font-semibold tracking-wide text-slate-50">
            Tada Chaipanya
          </span>
          <span className="text-xs text-emerald-300">Full-Stack Developer</span>
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          disabledOverflow
          className="bg-transparent flex-1 justify-end border-none min-w-0"
          items={[
            { key: "about", label: "About" },
            { key: "projects", label: "Projects" },
            { key: "experience", label: "Experience" },
            { key: "skills", label: "Skills" },
            { key: "contact", label: "Contact" },
          ]}
        />
      </Header>

      <Content className="px-4 lg:px-12 py-10 lg:py-16 bg-slate-50">
        <section id="about" className="max-w-5xl mx-auto mb-16">
          <Row gutter={[32, 32]} align="middle">
            <Col xs={24} md={14}>
              <Space orientation="vertical" size="middle" className="w-full">
                <Tag color="green" className="w-fit uppercase tracking-wide">
                  Tada Chaipanya • Full-Stack • Cloud Ready
                </Tag>
                <Title
                  level={1}
                  className="text-3xl! lg:text-4xl! text-emerald-500! mb-2!"
                >
                  Building reliable web platforms from UI to infrastructure.
                </Title>
                <Paragraph className="text-slate-600! text-sm! lg:text-base!">
                  Hi!, I&apos;m{" "}
                  <span className="font-semibold text-emerald-600!">
                    Tada Chaipanya
                  </span>
                  , a full-stack developer experienced in modern JavaScript
                  frameworks and production-grade backends. I design scalable
                  systems with clean frontends, robust APIs, and secure,
                  observable infrastructure on AWS.
                </Paragraph>
                <Space size="middle" wrap>
                  <Button
                    type="primary"
                    size="large"
                    className="bg-emerald-500 hover:bg-emerald-400!"
                    href="#projects"
                  >
                    View Projects
                  </Button>
                  <Button size="large" href="#contact">
                    Contact Me
                  </Button>
                </Space>
                <Space size="large" className="mt-4" wrap>
                  <Space orientation="vertical" size={0}>
                    <Text className="text-xs! uppercase text-slate-400">
                      Frontend
                    </Text>
                    <Text className="text-sm! text-slate-100 flex items-center">
                      <SiReact className="text-cyan-300" />
                      React, <SiNextdotjs className="text-black" />
                      Next.js, Vue, Angular
                    </Text>
                  </Space>
                  <Space orientation="vertical" size={0}>
                    <Text className="text-xs! uppercase text-slate-400">
                      Backend
                    </Text>
                    <Text className="text-sm! text-slate-100">
                      Node.js, Golang, PostgreSQL
                    </Text>
                  </Space>
                  <Space orientation="vertical" size={0}>
                    <Text className="text-xs! uppercase text-slate-400">
                      AWS
                    </Text>
                    <Text className="text-sm! text-slate-100">
                      ECR, CloudFront, WAF, DynamoDB
                    </Text>
                  </Space>
                </Space>
                <Space size="middle" className="mt-4" wrap>
                  <Button
                    shape="circle"
                    icon={<GithubOutlined />}
                    href="https://github.com/Megabite1997"
                    target="_blank"
                    rel="noreferrer"
                  />
                  <Button
                    shape="circle"
                    icon={<LinkedinOutlined />}
                    href="https://www.linkedin.com/in/tada-chaipanya-47b849214/"
                    target="_blank"
                    rel="noreferrer"
                  />
                  <Button
                    shape="circle"
                    icon={<MailOutlined />}
                    href="#contact"
                  />
                </Space>
              </Space>
            </Col>
            <Col xs={24} md={10}>
              <Card className="bg-white border-emerald-100 shadow-lg shadow-emerald-500/10">
                <Title level={4} className="text-emerald-500! mb-4!">
                  At a glance
                </Title>
                <Timeline
                  items={[
                    {
                      color: "green",
                      content:
                        "Design and build full-stack web apps with React/Next.js frontends and Node.js/Golang backends.",
                    },
                    {
                      color: "green",
                      content:
                        "Deploy and secure workloads on AWS using ECR, LightSail, CloudFront, WAF, and Secrets Manager.",
                    },
                    {
                      color: "green",
                      content:
                        "Work with relational and NoSQL data stores: PostgreSQL, MongoDB, DynamoDB.",
                    },
                  ]}
                />
              </Card>
            </Col>
          </Row>
        </section>

        <section id="projects" className="max-w-5xl mx-auto mb-16">
          <Title level={2} className="text-emerald-500! mb-6!">
            Featured Projects
          </Title>
          <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
              <Card
                title="Full-Stack SaaS Dashboard"
                className="h-full bg-white border-slate-200 shadow-sm"
              >
                <div className="h-40 w-full rounded-lg bg-linear-to-br from-emerald-50 to-slate-100 border border-emerald-100 flex items-center justify-center text-slate-400 text-sm">
                  Project preview placeholder
                </div>
                <Paragraph className="text-slate-600! text-sm!">
                  Multi-tenant analytics dashboard built with Next.js,
                  Node.js/Express, and PostgreSQL, featuring role-based access
                  and responsive UI.
                </Paragraph>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Next.js", "TypeScript", "PostgreSQL", "Tailwind"].map(
                    (tech) => (
                      <Tag key={tech} color="default">
                        {tech}
                      </Tag>
                    ),
                  )}
                </div>
                <Button
                  className="mt-4"
                  href="https://example.com/saas-dashboard"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Project
                </Button>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card
                title="Event-driven API Platform"
                className="h-full bg-white border-slate-200 shadow-sm"
              >
                <div className="h-40 w-full rounded-lg bg-linear-to-br from-blue-50 to-slate-100 border border-blue-100 flex items-center justify-center text-slate-400 text-sm">
                  Project preview placeholder
                </div>
                <Paragraph className="text-slate-600! text-sm!">
                  Golang microservices exposing REST/GraphQL APIs backed by
                  MongoDB and DynamoDB, containerised and shipped to AWS ECR.
                </Paragraph>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Golang", "MongoDB", "DynamoDB", "AWS ECR"].map((tech) => (
                    <Tag key={tech} color="default">
                      {tech}
                    </Tag>
                  ))}
                </div>
                <Button
                  className="mt-4"
                  href="https://example.com/event-api"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Project
                </Button>
              </Card>
            </Col>
          </Row>
        </section>

        <section id="experience" className="max-w-5xl mx-auto mb-16">
          <Title level={2} className="text-emerald-500! mb-6!">
            Experience Snapshot
          </Title>
          <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
              <Card className="bg-white border-slate-200 shadow-sm">
                <Title level={4} className="text-emerald-500! mb-2!">
                  Frontend Engineering
                </Title>
                <Paragraph className="text-slate-600! text-sm!">
                  Building design systems and production-ready UIs in React and
                  Next.js, with experience also in Vue and Angular for
                  cross-stack teams.
                </Paragraph>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card className="bg-white border-slate-200 shadow-sm">
                <Title level={4} className="text-emerald-500! mb-2!">
                  Backend & APIs
                </Title>
                <Paragraph className="text-slate-600! text-sm!">
                  Designing RESTful APIs and services using Node.js/Express and
                  Golang, with focus on performance, observability, and clean
                  architecture.
                </Paragraph>
              </Card>
            </Col>
          </Row>
        </section>

        <section id="skills" className="max-w-5xl mx-auto mb-16">
          <Title level={2} className="text-emerald-500! mb-6!">
            Skills
          </Title>
          <Row gutter={[24, 24]}>
            <Col xs={24} md={8}>
              <Card
                title={
                  <span className="flex items-center gap-2">
                    <CodeOutlined />
                    <span>Frontend</span>
                  </span>
                }
                className="bg-white border-slate-200 shadow-sm"
              >
                <div className="flex flex-wrap gap-2">
                  {frontendSkills.map((skill) => (
                    <Tag key={skill} color="green">
                      <span className="inline-flex items-center gap-1">
                        {getFrontendIcon(skill)}
                        <span>{skill}</span>
                      </span>
                    </Tag>
                  ))}
                </div>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card
                title={
                  <span className="flex items-center gap-2">
                    <ApiOutlined />
                    <span>Backend</span>
                  </span>
                }
                className="bg-white border-slate-200 shadow-sm"
              >
                <div className="flex flex-wrap gap-2">
                  {backendSkills.map((skill) => (
                    <Tag key={skill} color="blue">
                      <span className="inline-flex items-center gap-1">
                        {getBackendIcon(skill)}
                        <span>{skill}</span>
                      </span>
                    </Tag>
                  ))}
                </div>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card
                title={
                  <span className="flex items-center gap-2">
                    <CloudServerOutlined />
                    <span>Infrastructure</span>
                  </span>
                }
                className="bg-white border-slate-200 shadow-sm"
              >
                <div className="flex flex-wrap gap-2">
                  {infraSkills.map((skill) => (
                    <Tag key={skill} color="purple">
                      <span className="inline-flex items-center gap-1">
                        {getInfraIcon(skill)}
                        <span>{skill}</span>
                      </span>
                    </Tag>
                  ))}
                </div>
              </Card>
            </Col>
          </Row>
        </section>

        <section id="contact" className="max-w-5xl mx-auto mb-8">
          <Card className="bg-white border-emerald-200 shadow-md">
            <Row gutter={[24, 24]} align="middle">
              <Col xs={24} md={16}>
                <Title level={3} className="text-emerald-600! mb-2!">
                  Let&apos;s build something.
                </Title>
                <Paragraph className="text-slate-600! text-sm!">
                  Open to full-time roles and impactful projects where I can
                  contribute across frontend, backend, and cloud infrastructure.
                </Paragraph>
              </Col>
              <Col xs={24} md={8} className="flex md:justify-end">
                <Button
                  type="primary"
                  size="large"
                  icon={<MailOutlined />}
                  href="mailto:youremail@example.com"
                  className="bg-emerald-500 hover:bg-emerald-400! w-full md:w-auto"
                >
                  Email Me
                </Button>
              </Col>
            </Row>
          </Card>
        </section>
      </Content>

      <Footer className="bg-slate-900 text-slate-300 border-t border-slate-900/60 text-center text-xs">
        © {new Date().getFullYear()} Megabite1997 · Full-Stack Developer
      </Footer>
    </Layout>
  );
}
