import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingCreateWithoutProfileInput } from './data-audit-finding-create-without-profile.input';
import { Type } from 'class-transformer';
import { DataAuditFindingCreateOrConnectWithoutProfileInput } from './data-audit-finding-create-or-connect-without-profile.input';
import { DataAuditFindingCreateManyProfileInputEnvelope } from './data-audit-finding-create-many-profile-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DataAuditFindingWhereUniqueInput } from './data-audit-finding-where-unique.input';

@InputType()
export class DataAuditFindingUncheckedCreateNestedManyWithoutProfileInput {

    @Field(() => [DataAuditFindingCreateWithoutProfileInput], {nullable:true})
    @Type(() => DataAuditFindingCreateWithoutProfileInput)
    create?: Array<DataAuditFindingCreateWithoutProfileInput>;

    @Field(() => [DataAuditFindingCreateOrConnectWithoutProfileInput], {nullable:true})
    @Type(() => DataAuditFindingCreateOrConnectWithoutProfileInput)
    connectOrCreate?: Array<DataAuditFindingCreateOrConnectWithoutProfileInput>;

    @Field(() => DataAuditFindingCreateManyProfileInputEnvelope, {nullable:true})
    @Type(() => DataAuditFindingCreateManyProfileInputEnvelope)
    createMany?: DataAuditFindingCreateManyProfileInputEnvelope;

    @Field(() => [DataAuditFindingWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditFindingWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DataAuditFindingWhereUniqueInput, 'id'>>;
}
