import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditRunWhereInput } from './data-audit-run-where.input';
import { Type } from 'class-transformer';
import { DataAuditRunOrderByWithRelationInput } from './data-audit-run-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DataAuditRunWhereUniqueInput } from './data-audit-run-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DataAuditRunScalarFieldEnum } from './data-audit-run-scalar-field.enum';

@ArgsType()
export class FindFirstDataAuditRunOrThrowArgs {

    @Field(() => DataAuditRunWhereInput, {nullable:true})
    @Type(() => DataAuditRunWhereInput)
    where?: DataAuditRunWhereInput;

    @Field(() => [DataAuditRunOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DataAuditRunOrderByWithRelationInput>;

    @Field(() => DataAuditRunWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DataAuditRunWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DataAuditRunScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DataAuditRunScalarFieldEnum>;
}
