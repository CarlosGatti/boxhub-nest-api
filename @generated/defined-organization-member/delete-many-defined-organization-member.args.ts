import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationMemberWhereInput } from './defined-organization-member-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyDefinedOrganizationMemberArgs {

    @Field(() => DefinedOrganizationMemberWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationMemberWhereInput)
    where?: DefinedOrganizationMemberWhereInput;
}
