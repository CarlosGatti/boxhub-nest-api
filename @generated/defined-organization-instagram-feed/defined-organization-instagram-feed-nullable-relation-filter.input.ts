import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedWhereInput } from './defined-organization-instagram-feed-where.input';

@InputType()
export class DefinedOrganizationInstagramFeedNullableRelationFilter {

    @Field(() => DefinedOrganizationInstagramFeedWhereInput, {nullable:true})
    is?: DefinedOrganizationInstagramFeedWhereInput;

    @Field(() => DefinedOrganizationInstagramFeedWhereInput, {nullable:true})
    isNot?: DefinedOrganizationInstagramFeedWhereInput;
}
