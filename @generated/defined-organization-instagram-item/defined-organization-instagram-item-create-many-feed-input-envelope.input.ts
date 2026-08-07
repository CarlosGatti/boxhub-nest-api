import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramItemCreateManyFeedInput } from './defined-organization-instagram-item-create-many-feed.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationInstagramItemCreateManyFeedInputEnvelope {

    @Field(() => [DefinedOrganizationInstagramItemCreateManyFeedInput], {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemCreateManyFeedInput)
    data!: Array<DefinedOrganizationInstagramItemCreateManyFeedInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
