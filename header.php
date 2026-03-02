<!DOCTYPE html>
<html <?php language_attributes(); ?>>
	<head>
		<meta charset="<?php bloginfo( 'charset' ); ?>" />
		<meta name="viewport" content="width=device-width" />
		 <script type="text/javascript">
			var getTemplateDirectoryURI = "<?php echo get_template_directory_uri(); ?>";
		</script>
		<script src="<?php echo get_template_directory_uri() ?>/dist/js/bundle.js" type="module"></script>
		<link rel="manifest" href="<?php echo get_template_directory_uri(); ?>/dist/favicon/manifest.json">
		<link rel="apple-touch-icon" sizes="180x180" href="<?php echo get_template_directory_uri(); ?>/dist/favicon/apple-touch-icon.png">
		<link rel="icon" type="image/png" sizes="32x32" href="<?php echo get_template_directory_uri(); ?>/dist/favicon/favicon-32x32.png">
		<link rel="icon" type="image/png" sizes="16x16" href="<?php echo get_template_directory_uri(); ?>/dist/favicon/favicon-16x16.png">
		<link rel="manifest" href="<?php echo get_template_directory_uri(); ?>/dist/favicon/site.webmanifest">
		<link rel="mask-icon" href="<?php echo get_template_directory_uri(); ?>/dist/favicon/safari-pinned-tab.svg" color="#5bbad5">
		<meta name="msapplication-TileColor" content="#B4D8F3">
		<meta name="theme-color" content="#B4D8F3">
		<?php wp_head(); ?>
		<!-- Global site tag (gtag.js) - Google Analytics -->
		<script async src="https://www.googletagmanager.com/gtag/js?id=G-5Y7JN154GH"></script>
		<script>
		  window.dataLayer = window.dataLayer || [];
		  function gtag(){dataLayer.push(arguments);}
		  gtag('js', new Date());

		  gtag('config', 'G-5Y7JN154GH');
		</script>
	</head>
	<body <?php body_class(); ?>>
		<div id="wrapper" class="hfeed body-bg">
			<?php get_template_part('components/base-components/navigation'); ?>

			<div id="body">
