import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks, InspectorControls} from '@wordpress/block-editor';
import {PanelBody, TextControl, ToggleControl} from '@wordpress/components';

import {populateAttributes} from '../../utils';
import './index.scss';

import {BLOCK_NAME as CHILDREN_BLOCK_NAME} from './industry';

export const BLOCK_NAME = 'klik/industries';

const config = {
  title: 'Industries',
  icon: 'buddicons-groups',
  category: 'sections',
  keywords: ['industries'],
  supports: {},
  attributes: {
    instanceId: {type: 'string'},
    featureText: {type: 'string'},
    title: {type: 'string'},
    buttonLink: {type: 'string'},
    buttonTitle: {type: 'string', default: 'Get started'},
    buttonClassName: {type: 'string'},
    showMore: {type: 'boolean', default: false},
  },
  edit(props) {
    populateAttributes({}, props);
    const {setAttributes, attributes} = props;
    const {
      featureText,
      title,
      buttonLink,
      buttonTitle,
      buttonClassName,
      showMore,
    } = attributes;

    return (
      <>
        <InspectorControls>
          <PanelBody title={'Setting'}>
            <TextControl
              label='Featured text'
              value={featureText}
              onChange={(value) => setAttributes({featureText: value})}
            />
            <TextControl
              label='Title'
              value={title}
              onChange={(value) => setAttributes({title: value})}
            />
            <TextControl
              label='Button Link'
              value={buttonLink}
              onChange={(value) => setAttributes({buttonLink: value})}
            />
            <TextControl
              label='Button Title'
              value={buttonTitle}
              onChange={(value) => setAttributes({buttonTitle: value})}
            />
            <TextControl
              label='Button Class Name'
              value={buttonClassName}
              onChange={(value) => setAttributes({buttonClassName: value})}
            />
            <ToggleControl
              label='Output only 4 industries'
              checked={showMore}
              onChange={(value) => setAttributes({showMore: value})}
            />
          </PanelBody>
        </InspectorControls>
        <InnerBlocks
          allowedBlocks={[CHILDREN_BLOCK_NAME]}
          orientation='horizontal'
        />
      </>
    );
  },
  save(props) {
    const {
      featureText,
      title,
      buttonLink,
      buttonTitle,
      buttonClassName,
      showMore,
    } = props.attributes;

    return (
      <section id='industriesWrapper'>
        <div className='section-industries section-wrapper-1127'>
          <div className='industries-info'>
            <div className='industries-info-wrapper' id='stickyBlock'>
              {featureText && <p className='feature-p'>{featureText}</p>}
              {title && <h3>{title}</h3>}
              {buttonLink && (
                <a
                  className={`btn btn__button-green ${buttonClassName}`}
                  href={buttonLink}
                >
                  {buttonTitle}
                </a>
              )}
            </div>
          </div>
          <div className='industries-wrapper'>
            <InnerBlocks.Content />
          </div>
        </div>

        {showMore && (
          <button
            type='button'
            className='show-more-button-industries btn btn__white-green'
          >
            Show more industries
          </button>
        )}
      </section>
    );
  },
};

registerBlockType(BLOCK_NAME, config);
