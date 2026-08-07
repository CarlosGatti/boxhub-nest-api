import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationUpdateManyMutationInput } from './defined-organization-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';

@ArgsType()
export class UpdateManyDefinedOrganizationArgs {

    @Field(() => DefinedOrganizationUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateManyMutationInput)
    data!: DefinedOrganizationUpdateManyMutationInput;

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;
}
