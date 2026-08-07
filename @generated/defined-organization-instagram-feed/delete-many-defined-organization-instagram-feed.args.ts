import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedWhereInput } from './defined-organization-instagram-feed-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyDefinedOrganizationInstagramFeedArgs {

    @Field(() => DefinedOrganizationInstagramFeedWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedWhereInput)
    where?: DefinedOrganizationInstagramFeedWhereInput;
}
