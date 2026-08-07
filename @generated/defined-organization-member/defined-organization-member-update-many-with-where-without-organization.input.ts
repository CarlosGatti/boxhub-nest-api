import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationMemberScalarWhereInput } from './defined-organization-member-scalar-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationMemberUpdateManyMutationInput } from './defined-organization-member-update-many-mutation.input';

@InputType()
export class DefinedOrganizationMemberUpdateManyWithWhereWithoutOrganizationInput {

    @Field(() => DefinedOrganizationMemberScalarWhereInput, {nullable:false})
    @Type(() => DefinedOrganizationMemberScalarWhereInput)
    where!: DefinedOrganizationMemberScalarWhereInput;

    @Field(() => DefinedOrganizationMemberUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationMemberUpdateManyMutationInput)
    data!: DefinedOrganizationMemberUpdateManyMutationInput;
}
