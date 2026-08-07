import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationMemberCreateManyInput } from './defined-organization-member-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDefinedOrganizationMemberArgs {

    @Field(() => [DefinedOrganizationMemberCreateManyInput], {nullable:false})
    @Type(() => DefinedOrganizationMemberCreateManyInput)
    data!: Array<DefinedOrganizationMemberCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
