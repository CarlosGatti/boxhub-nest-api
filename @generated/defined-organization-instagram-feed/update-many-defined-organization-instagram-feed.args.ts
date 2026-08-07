import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedUpdateManyMutationInput } from './defined-organization-instagram-feed-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedWhereInput } from './defined-organization-instagram-feed-where.input';

@ArgsType()
export class UpdateManyDefinedOrganizationInstagramFeedArgs {

    @Field(() => DefinedOrganizationInstagramFeedUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedUpdateManyMutationInput)
    data!: DefinedOrganizationInstagramFeedUpdateManyMutationInput;

    @Field(() => DefinedOrganizationInstagramFeedWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedWhereInput)
    where?: DefinedOrganizationInstagramFeedWhereInput;
}
