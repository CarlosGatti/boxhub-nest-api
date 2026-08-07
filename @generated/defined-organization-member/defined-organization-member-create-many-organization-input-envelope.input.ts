import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationMemberCreateManyOrganizationInput } from './defined-organization-member-create-many-organization.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationMemberCreateManyOrganizationInputEnvelope {

    @Field(() => [DefinedOrganizationMemberCreateManyOrganizationInput], {nullable:false})
    @Type(() => DefinedOrganizationMemberCreateManyOrganizationInput)
    data!: Array<DefinedOrganizationMemberCreateManyOrganizationInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
