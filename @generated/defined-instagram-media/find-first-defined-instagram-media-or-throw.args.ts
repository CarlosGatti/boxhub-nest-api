import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedInstagramMediaWhereInput } from './defined-instagram-media-where.input';
import { Type } from 'class-transformer';
import { DefinedInstagramMediaOrderByWithRelationInput } from './defined-instagram-media-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedInstagramMediaWhereUniqueInput } from './defined-instagram-media-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedInstagramMediaScalarFieldEnum } from './defined-instagram-media-scalar-field.enum';

@ArgsType()
export class FindFirstDefinedInstagramMediaOrThrowArgs {

    @Field(() => DefinedInstagramMediaWhereInput, {nullable:true})
    @Type(() => DefinedInstagramMediaWhereInput)
    where?: DefinedInstagramMediaWhereInput;

    @Field(() => [DefinedInstagramMediaOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedInstagramMediaOrderByWithRelationInput>;

    @Field(() => DefinedInstagramMediaWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedInstagramMediaWhereUniqueInput, 'id' | 'instagramIntegrationId_instagramMediaId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DefinedInstagramMediaScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DefinedInstagramMediaScalarFieldEnum>;
}
