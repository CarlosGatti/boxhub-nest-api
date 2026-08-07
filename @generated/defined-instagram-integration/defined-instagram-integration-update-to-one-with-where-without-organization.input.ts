import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationWhereInput } from './defined-instagram-integration-where.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationUpdateWithoutOrganizationInput } from './defined-instagram-integration-update-without-organization.input';

@InputType()
export class DefinedInstagramIntegrationUpdateToOneWithWhereWithoutOrganizationInput {

    @Field(() => DefinedInstagramIntegrationWhereInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereInput)
    where?: DefinedInstagramIntegrationWhereInput;

    @Field(() => DefinedInstagramIntegrationUpdateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationUpdateWithoutOrganizationInput)
    data!: DefinedInstagramIntegrationUpdateWithoutOrganizationInput;
}
