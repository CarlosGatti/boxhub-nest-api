import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAbsenceCreateWithoutRevisionInput } from './csp-schedule-absence-create-without-revision.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceCreateOrConnectWithoutRevisionInput } from './csp-schedule-absence-create-or-connect-without-revision.input';
import { CspScheduleAbsenceUpsertWithWhereUniqueWithoutRevisionInput } from './csp-schedule-absence-upsert-with-where-unique-without-revision.input';
import { CspScheduleAbsenceCreateManyRevisionInputEnvelope } from './csp-schedule-absence-create-many-revision-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAbsenceWhereUniqueInput } from './csp-schedule-absence-where-unique.input';
import { CspScheduleAbsenceUpdateWithWhereUniqueWithoutRevisionInput } from './csp-schedule-absence-update-with-where-unique-without-revision.input';
import { CspScheduleAbsenceUpdateManyWithWhereWithoutRevisionInput } from './csp-schedule-absence-update-many-with-where-without-revision.input';
import { CspScheduleAbsenceScalarWhereInput } from './csp-schedule-absence-scalar-where.input';

@InputType()
export class CspScheduleAbsenceUncheckedUpdateManyWithoutRevisionNestedInput {

    @Field(() => [CspScheduleAbsenceCreateWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAbsenceCreateWithoutRevisionInput)
    create?: Array<CspScheduleAbsenceCreateWithoutRevisionInput>;

    @Field(() => [CspScheduleAbsenceCreateOrConnectWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAbsenceCreateOrConnectWithoutRevisionInput)
    connectOrCreate?: Array<CspScheduleAbsenceCreateOrConnectWithoutRevisionInput>;

    @Field(() => [CspScheduleAbsenceUpsertWithWhereUniqueWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAbsenceUpsertWithWhereUniqueWithoutRevisionInput)
    upsert?: Array<CspScheduleAbsenceUpsertWithWhereUniqueWithoutRevisionInput>;

    @Field(() => CspScheduleAbsenceCreateManyRevisionInputEnvelope, {nullable:true})
    @Type(() => CspScheduleAbsenceCreateManyRevisionInputEnvelope)
    createMany?: CspScheduleAbsenceCreateManyRevisionInputEnvelope;

    @Field(() => [CspScheduleAbsenceWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAbsenceWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAbsenceWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAbsenceWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAbsenceUpdateWithWhereUniqueWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAbsenceUpdateWithWhereUniqueWithoutRevisionInput)
    update?: Array<CspScheduleAbsenceUpdateWithWhereUniqueWithoutRevisionInput>;

    @Field(() => [CspScheduleAbsenceUpdateManyWithWhereWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAbsenceUpdateManyWithWhereWithoutRevisionInput)
    updateMany?: Array<CspScheduleAbsenceUpdateManyWithWhereWithoutRevisionInput>;

    @Field(() => [CspScheduleAbsenceScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleAbsenceScalarWhereInput)
    deleteMany?: Array<CspScheduleAbsenceScalarWhereInput>;
}
