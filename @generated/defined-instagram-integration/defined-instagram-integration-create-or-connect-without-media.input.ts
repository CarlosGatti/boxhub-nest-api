import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedInstagramIntegrationWhereUniqueInput } from './defined-instagram-integration-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationCreateWithoutMediaInput } from './defined-instagram-integration-create-without-media.input';

@InputType()
export class DefinedInstagramIntegrationCreateOrConnectWithoutMediaInput {

    @Field(() => DefinedInstagramIntegrationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>;

    @Field(() => DefinedInstagramIntegrationCreateWithoutMediaInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationCreateWithoutMediaInput)
    create!: DefinedInstagramIntegrationCreateWithoutMediaInput;
}
