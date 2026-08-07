import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationMemberUpdateManyMutationInput } from './defined-organization-member-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationMemberWhereInput } from './defined-organization-member-where.input';

@ArgsType()
export class UpdateManyDefinedOrganizationMemberArgs {

    @Field(() => DefinedOrganizationMemberUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationMemberUpdateManyMutationInput)
    data!: DefinedOrganizationMemberUpdateManyMutationInput;

    @Field(() => DefinedOrganizationMemberWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationMemberWhereInput)
    where?: DefinedOrganizationMemberWhereInput;
}
