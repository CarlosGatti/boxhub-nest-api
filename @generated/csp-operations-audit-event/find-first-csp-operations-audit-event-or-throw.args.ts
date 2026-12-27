import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspOperationsAuditEventWhereInput } from './csp-operations-audit-event-where.input';
import { Type } from 'class-transformer';
import { CspOperationsAuditEventOrderByWithRelationInput } from './csp-operations-audit-event-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspOperationsAuditEventWhereUniqueInput } from './csp-operations-audit-event-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspOperationsAuditEventScalarFieldEnum } from './csp-operations-audit-event-scalar-field.enum';

@ArgsType()
export class FindFirstCspOperationsAuditEventOrThrowArgs {

    @Field(() => CspOperationsAuditEventWhereInput, {nullable:true})
    @Type(() => CspOperationsAuditEventWhereInput)
    where?: CspOperationsAuditEventWhereInput;

    @Field(() => [CspOperationsAuditEventOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspOperationsAuditEventOrderByWithRelationInput>;

    @Field(() => CspOperationsAuditEventWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspOperationsAuditEventScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspOperationsAuditEventScalarFieldEnum>;
}
