import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationCreateManyConnectedByInput } from './defined-instagram-integration-create-many-connected-by.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedInstagramIntegrationCreateManyConnectedByInputEnvelope {

    @Field(() => [DefinedInstagramIntegrationCreateManyConnectedByInput], {nullable:false})
    @Type(() => DefinedInstagramIntegrationCreateManyConnectedByInput)
    data!: Array<DefinedInstagramIntegrationCreateManyConnectedByInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
