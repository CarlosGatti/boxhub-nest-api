import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramFeedWhereUniqueInput } from './defined-organization-instagram-feed-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueDefinedOrganizationInstagramFeedOrThrowArgs {

    @Field(() => DefinedOrganizationInstagramFeedWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationInstagramFeedWhereUniqueInput, 'id' | 'organizationId'>;
}
