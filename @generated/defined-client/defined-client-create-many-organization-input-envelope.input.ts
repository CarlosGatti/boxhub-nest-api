import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedClientCreateManyOrganizationInput } from './defined-client-create-many-organization.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedClientCreateManyOrganizationInputEnvelope {

    @Field(() => [DefinedClientCreateManyOrganizationInput], {nullable:false})
    @Type(() => DefinedClientCreateManyOrganizationInput)
    data!: Array<DefinedClientCreateManyOrganizationInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
