import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramItemWhereUniqueInput } from './defined-organization-instagram-item-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueDefinedOrganizationInstagramItemOrThrowArgs {

    @Field(() => DefinedOrganizationInstagramItemWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationInstagramItemWhereUniqueInput, 'id'>;
}
