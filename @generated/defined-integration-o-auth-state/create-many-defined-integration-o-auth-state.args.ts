import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateCreateManyInput } from './defined-integration-o-auth-state-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDefinedIntegrationOAuthStateArgs {

    @Field(() => [DefinedIntegrationOAuthStateCreateManyInput], {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateCreateManyInput)
    data!: Array<DefinedIntegrationOAuthStateCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
