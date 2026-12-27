import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterWorkCalendarCreateWithoutFacilityInput } from './csp-porter-work-calendar-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspPorterWorkCalendarCreateOrConnectWithoutFacilityInput } from './csp-porter-work-calendar-create-or-connect-without-facility.input';
import { CspPorterWorkCalendarUpsertWithWhereUniqueWithoutFacilityInput } from './csp-porter-work-calendar-upsert-with-where-unique-without-facility.input';
import { CspPorterWorkCalendarCreateManyFacilityInputEnvelope } from './csp-porter-work-calendar-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterWorkCalendarWhereUniqueInput } from './csp-porter-work-calendar-where-unique.input';
import { CspPorterWorkCalendarUpdateWithWhereUniqueWithoutFacilityInput } from './csp-porter-work-calendar-update-with-where-unique-without-facility.input';
import { CspPorterWorkCalendarUpdateManyWithWhereWithoutFacilityInput } from './csp-porter-work-calendar-update-many-with-where-without-facility.input';
import { CspPorterWorkCalendarScalarWhereInput } from './csp-porter-work-calendar-scalar-where.input';

@InputType()
export class CspPorterWorkCalendarUncheckedUpdateManyWithoutFacilityNestedInput {

    @Field(() => [CspPorterWorkCalendarCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterWorkCalendarCreateWithoutFacilityInput)
    create?: Array<CspPorterWorkCalendarCreateWithoutFacilityInput>;

    @Field(() => [CspPorterWorkCalendarCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterWorkCalendarCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspPorterWorkCalendarCreateOrConnectWithoutFacilityInput>;

    @Field(() => [CspPorterWorkCalendarUpsertWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterWorkCalendarUpsertWithWhereUniqueWithoutFacilityInput)
    upsert?: Array<CspPorterWorkCalendarUpsertWithWhereUniqueWithoutFacilityInput>;

    @Field(() => CspPorterWorkCalendarCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspPorterWorkCalendarCreateManyFacilityInputEnvelope)
    createMany?: CspPorterWorkCalendarCreateManyFacilityInputEnvelope;

    @Field(() => [CspPorterWorkCalendarWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterWorkCalendarWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspPorterWorkCalendarWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterWorkCalendarWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterWorkCalendarWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspPorterWorkCalendarWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterWorkCalendarWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterWorkCalendarWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspPorterWorkCalendarWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterWorkCalendarWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterWorkCalendarWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterWorkCalendarWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterWorkCalendarUpdateWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterWorkCalendarUpdateWithWhereUniqueWithoutFacilityInput)
    update?: Array<CspPorterWorkCalendarUpdateWithWhereUniqueWithoutFacilityInput>;

    @Field(() => [CspPorterWorkCalendarUpdateManyWithWhereWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterWorkCalendarUpdateManyWithWhereWithoutFacilityInput)
    updateMany?: Array<CspPorterWorkCalendarUpdateManyWithWhereWithoutFacilityInput>;

    @Field(() => [CspPorterWorkCalendarScalarWhereInput], {nullable:true})
    @Type(() => CspPorterWorkCalendarScalarWhereInput)
    deleteMany?: Array<CspPorterWorkCalendarScalarWhereInput>;
}
