import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterWorkCalendarCreateWithoutFacilityInput } from './csp-porter-work-calendar-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspPorterWorkCalendarCreateOrConnectWithoutFacilityInput } from './csp-porter-work-calendar-create-or-connect-without-facility.input';
import { CspPorterWorkCalendarCreateManyFacilityInputEnvelope } from './csp-porter-work-calendar-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterWorkCalendarWhereUniqueInput } from './csp-porter-work-calendar-where-unique.input';

@InputType()
export class CspPorterWorkCalendarUncheckedCreateNestedManyWithoutFacilityInput {

    @Field(() => [CspPorterWorkCalendarCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterWorkCalendarCreateWithoutFacilityInput)
    create?: Array<CspPorterWorkCalendarCreateWithoutFacilityInput>;

    @Field(() => [CspPorterWorkCalendarCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterWorkCalendarCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspPorterWorkCalendarCreateOrConnectWithoutFacilityInput>;

    @Field(() => CspPorterWorkCalendarCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspPorterWorkCalendarCreateManyFacilityInputEnvelope)
    createMany?: CspPorterWorkCalendarCreateManyFacilityInputEnvelope;

    @Field(() => [CspPorterWorkCalendarWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterWorkCalendarWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterWorkCalendarWhereUniqueInput, 'id'>>;
}
