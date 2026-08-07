import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationUpdateManyMutationInput } from './defined-instagram-integration-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationWhereInput } from './defined-instagram-integration-where.input';

@ArgsType()
export class UpdateManyDefinedInstagramIntegrationArgs {

    @Field(() => DefinedInstagramIntegrationUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationUpdateManyMutationInput)
    data!: DefinedInstagramIntegrationUpdateManyMutationInput;

    @Field(() => DefinedInstagramIntegrationWhereInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereInput)
    where?: DefinedInstagramIntegrationWhereInput;
}
