import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedInstagramIntegrationWhereUniqueInput } from './defined-instagram-integration-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueDefinedInstagramIntegrationOrThrowArgs {

    @Field(() => DefinedInstagramIntegrationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>;
}
