import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditShareWhereInput } from './data-audit-share-where.input';
import { Type } from 'class-transformer';
import { DataAuditShareOrderByWithRelationInput } from './data-audit-share-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DataAuditShareWhereUniqueInput } from './data-audit-share-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DataAuditShareScalarFieldEnum } from './data-audit-share-scalar-field.enum';

@ArgsType()
export class FindFirstDataAuditShareOrThrowArgs {

    @Field(() => DataAuditShareWhereInput, {nullable:true})
    @Type(() => DataAuditShareWhereInput)
    where?: DataAuditShareWhereInput;

    @Field(() => [DataAuditShareOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DataAuditShareOrderByWithRelationInput>;

    @Field(() => DataAuditShareWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DataAuditShareWhereUniqueInput, 'id' | 'token'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DataAuditShareScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DataAuditShareScalarFieldEnum>;
}
