<?php if( have_rows('document_repeater') ): ?>
  <div class="buttons">
    <?php while ( have_rows('document_repeater') ) : the_row();?>
      <?php
          $document = get_sub_field('document');
          $button_text = get_sub_field('button_text');
      ?>
      <!-- BUTTON  -->
      <a href="<?php echo $document; ?>" target="_blank">
        <button>
          <?php echo $button_text; ?>
        </button>
      </a>
    <?php endwhile; ?>
  </div>
<?php endif; ?>
