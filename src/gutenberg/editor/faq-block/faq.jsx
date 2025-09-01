import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks, RichText} from '@wordpress/block-editor';
import {populateAttributes} from '../../utils';

export const BLOCK_NAME = 'hope/faq-item';

const config = {
	title: 'FAQ Item',
	icon: 'book-alt',
	category: 'sections',
	parent: ['kd/faq-items'],
	keywords: ['faqs'],
	supports: {},
	attributes: {
		instanceId: {type: 'string'},
		question: {
			type: 'string',
			source: 'text'
		}
	},
	edit(props) {
		populateAttributes({}, props);
		const {setAttributes, attributes} = props;
		const {question} = attributes;
		const divStyle = {
			padding: '15px',
			border: '1px solid #0081c9',
			margin: '10px 0'
		};
		return (
			<div style={divStyle}>
				<RichText
					key='question'
					tagName='h4'
					value={question}
					allowedFormats={[]}
					placeholder='Question...'
					onChange={(value) => setAttributes({question: value})}
				/>
				<InnerBlocks/>
			</div>
		)
	},
	save(props) {
		return <div className={'faq-block-item'}>
			<div className="question">
				<RichText.Content value={ props.attributes.question } />
			</div>
			<div className="answer">
				<InnerBlocks.Content/>
			</div>
		</div>
	}
}
registerBlockType(BLOCK_NAME, config);
