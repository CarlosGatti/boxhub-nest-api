import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationMemberCreateManyUserInput } from './defined-organization-member-create-many-user.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationMemberCreateManyUserInputEnvelope {

    @Field(() => [DefinedOrganizationMemberCreateManyUserInput], {nullable:false})
    @Type(() => DefinedOrganizationMemberCreateManyUserInput)
    data!: Array<DefinedOrganizationMemberCreateManyUserInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
