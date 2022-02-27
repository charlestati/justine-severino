const path = require("node:path");

module.exports = {
  siteMetadata: {
    title: "Creative Ju’s by Justine Severino",
    author: "Justine Severino",
    description: "Visual designer, multimedia artist & creative problem solver",
    twitter: "@justineseverino",
    siteUrl: "https://justineseverino.com/",
  },
  plugins: [
    "gatsby-plugin-react-helmet",
    {
      resolve: "gatsby-source-filesystem",
      options: {
        name: "projects",
        path: path.join(__dirname, "src/projects/"),
      },
    },
    {
      resolve: "gatsby-plugin-mdx",
      options: {
        gatsbyRemarkPlugins: [
          {
            resolve: "gatsby-remark-images",
            options: {
              maxWidth: 1320,
              quality: 95,
              withWebp: true,
              withAvif: true,
              linkImagesToOriginal: false,
              backgroundColor: "transparent",
            },
          },
        ],
      },
    },
    "gatsby-plugin-image",
    {
      resolve: "gatsby-source-filesystem",
      options: {
        name: "media",
        path: path.join(__dirname, "src/media/"),
      },
    },
    "gatsby-transformer-sharp",
    {
      resolve: "gatsby-plugin-sharp",
      options: {
        defaults: {
          formats: ["auto", "webp", "avif"],
          quality: 95,
        },
      },
    },
    {
      resolve: "gatsby-plugin-manifest",
      options: {
        name: "Justine Severino",
        short_name: "Justine",
        start_url: "/",
        background_color: "#f9f7ef",
        theme_color: "#f9f7ef",
        display: "minimal-ui",
        icon: "src/media/icon.png",
      },
    },
    {
      resolve: "gatsby-plugin-offline",
      options: {
        precachePages: ["/contact/", "/project/*"],
      },
    },
    {
      resolve: "gatsby-plugin-sass",
      options: {
        postCssPlugins: [require("postcss-preset-env")({ stage: 0 })],
      },
    },
    {
      resolve: "gatsby-plugin-react-svg",
      options: {
        rule: {
          exclude: /media/,
        },
      },
    },
    {
      resolve: "gatsby-plugin-modal-routing",
      options: {
        modalProps: {
          className: "modal-dialog modal-xl",
          overlayClassName: "modal",
          bodyOpenClassName: "modal-open",
          closeTimeoutMS: 250,
        },
      },
    },
  ],
};
