import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAbsenceCreateWithoutRevisionInput } from './csp-schedule-absence-create-without-revision.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceCreateOrConnectWithoutRevisionInput } from './csp-schedule-absence-create-or-connect-without-revision.input';
import { CspScheduleAbsenceCreateManyRevisionInputEnvelope } from './csp-schedule-absence-create-many-revision-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAbsenceWhereUniqueInput } from './csp-schedule-absence-where-unique.input';

@InputType()
export class CspScheduleAbsenceUncheckedCreateNestedManyWithoutRevisionInput {

    @Field(() => [CspScheduleAbsenceCreateWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAbsenceCreateWithoutRevisionInput)
    create?: Array<CspScheduleAbsenceCreateWithoutRevisionInput>;

    @Field(() => [CspScheduleAbsenceCreateOrConnectWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAbsenceCreateOrConnectWithoutRevisionInput)
    connectOrCreate?: Array<CspScheduleAbsenceCreateOrConnectWithoutRevisionInput>;

    @Field(() => CspScheduleAbsenceCreateManyRevisionInputEnvelope, {nullable:true})
    @Type(() => CspScheduleAbsenceCreateManyRevisionInputEnvelope)
    createMany?: CspScheduleAbsenceCreateManyRevisionInputEnvelope;

    @Field(() => [CspScheduleAbsenceWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>>;
}
