<?php
/* Template Name: Home */

$hero_image = get_field('hero_image');
$desktop_image = $hero_image['desktop_image'];
$tablet_image = $hero_image['tablet_image'];
$mobile_image = $hero_image['mobile_image'];
$image_alignment = $hero_image['image_alignment'];
$image_credit = $hero_image['image_credit'];

?>

<?php get_header(); ?>


<div id="content" class="home">

  <!-- HERO --> 
  <div class="home-header">
    <div class="header-content single-reveal">
      <div class="container">
        <div class="logomark">
          <img class="" src="<?php echo get_template_directory_uri(); ?>/dist/images/logo.png" />
        </div>
        <div class="logomark-xs">
          <img class="" src="<?php echo get_template_directory_uri(); ?>/dist/images/logo-home-xs.png" />
        </div>
        <div class="photo-credit">
          <span><?php echo $image_credit ?></span>
        </div>
      </div>
    </div>
    <div
        id="image"
        class="image hero-image single-reveal <?php echo $image_alignment ?>"
        data-desktop-url="<?php echo $desktop_image ?>"
        data-tablet-url="<?php echo $tablet_image ?>"
        data-mobile-url="<?php echo $mobile_image ?>"
    >
        <img src="<?php echo $desktop_image ?>" />
    </div>
  </div>
  
  <div class="home-acclaim container">
    <?php get_template_part('components/common-components/acclaim'); ?>
  </div>

  <div class="home-cta container">
    <a href="/acclaim">
      <button>Read More Acclaim</button>
    </a>
  </div>


</div>


<?php get_footer(); ?>
