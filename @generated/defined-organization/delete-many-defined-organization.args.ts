import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyDefinedOrganizationArgs {

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;
}
